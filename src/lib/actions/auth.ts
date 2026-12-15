'use server'

import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { becomeAffiliate } from '@/lib/actions/affiliates'
import { getAppUrl } from '@/lib/constants'
import { sendPasswordResetEmail } from '@/lib/email'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// Si la persona llego con un link de afiliado (?ref=CODE, guardado como
// cookie por el middleware), le asignamos ese afiliado en su profile. Usa el
// service role porque en el momento del signup puede que todavia no haya
// sesion todavia y la escritura via RLS del usuario no funcionaria.
async function attributeReferral(userId: string) {
  const cookieStore = await cookies()
  const ref = cookieStore.get('ul_ref')?.value
  if (!ref) return

  const service = createServiceClient()

  const { data: affiliate } = await service
    .from('affiliates')
    .select('id, user_id, status')
    .eq('code', ref)
    .maybeSingle()

  if (!affiliate || affiliate.status !== 'approved' || affiliate.user_id === userId) return

  await service
    .from('profiles')
    .update({ referred_by_affiliate_id: affiliate.id })
    .eq('id', userId)
    .is('referred_by_affiliate_id', null)
}

export type SignUpState = {
  error?: string
  fields?: { fullName: string; email: string }
}

// Traduce los errores de Supabase Auth que puede ver la persona al registrarse
// o loguearse. Si no lo reconocemos, mostramos un mensaje generico en vez del
// texto en ingles.
function authErrorMessage(error: { code?: string; message: string }): string {
  const code = error.code ?? ''
  const msg = error.message.toLowerCase()
  if (code === 'email_exists' || code === 'user_already_exists' || msg.includes('already been registered') || msg.includes('already registered')) {
    return 'Ya existe una cuenta con ese email. Iniciá sesión.'
  }
  if (code === 'weak_password' || msg.includes('password should')) {
    return 'La contraseña es muy débil. Usá al menos 6 caracteres.'
  }
  if (code === 'email_address_invalid' || msg.includes('invalid email') || msg.includes('is invalid')) {
    return 'El email no es válido.'
  }
  if (code === 'invalid_credentials' || msg.includes('invalid login credentials')) {
    return 'Email o contraseña incorrectos.'
  }
  if (code === 'email_not_confirmed' || msg.includes('email not confirmed')) {
    return 'Tu cuenta todavía no está activada. Escribinos y la activamos.'
  }
  if (code === 'over_request_rate_limit' || msg.includes('rate limit')) {
    return 'Demasiados intentos seguidos. Probá de nuevo en unos minutos.'
  }
  return 'No pudimos completar la operación. Probá de nuevo.'
}

// Se usa con useActionState: si algo falla devuelve el error y los datos que
// ya cargo la persona (nombre y email) para que el formulario no se borre.
// La contraseña nunca se devuelve.
export async function signUp(_prev: SignUpState, formData: FormData): Promise<SignUpState> {
  const email = ((formData.get('email') as string) ?? '').trim()
  const password = (formData.get('password') as string) ?? ''
  const confirmPassword = (formData.get('confirmPassword') as string) ?? ''
  const fullName = ((formData.get('fullName') as string) ?? '').trim()
  // Si viene de /register?intent=affiliate (link desde la landing publica
  // /afiliados), damos de alta la cuenta como afiliado automaticamente y la
  // mandamos directo a su panel, en vez de al dashboard de estudiante.
  const intent = formData.get('intent') as string
  const fields = { fullName, email }

  if (password !== confirmPassword) {
    return { error: 'Las contraseñas no coinciden', fields }
  }

  // El registro no pide confirmar el email: creamos el usuario ya confirmado
  // con el service role (asi no depende del switch "Confirm email" de
  // Supabase ni de su limite de emails) y despues iniciamos sesion.
  const service = createServiceClient()
  const { data: created, error: createError } = await service.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  })

  if (createError || !created.user) {
    return { error: createError ? authErrorMessage(createError) : 'No pudimos crear la cuenta. Probá de nuevo.', fields }
  }

  const supabase = await createClient()
  const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })

  if (signInError) {
    redirect(`/login?message=${encodeURIComponent('Tu cuenta está creada. Iniciá sesión para continuar.')}`)
  }

  await attributeReferral(created.user.id)

  if (intent === 'affiliate') {
    await becomeAffiliate()
    redirect('/dashboard/afiliados')
  }
  redirect('/dashboard')
}

export async function signIn(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  // Permite mandar a un destino puntual despues de loguearse (ej: alguien
  // que entro por /afiliados y toco "Iniciar sesion" termina en su panel de
  // afiliado, no en el dashboard generico). Solo se acepta una ruta interna
  // (empieza con "/"), nunca una URL externa.
  const redirectTo = formData.get('redirect') as string
  const destination = redirectTo?.startsWith('/') ? redirectTo : '/dashboard'

  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    const query = new URLSearchParams({ error: authErrorMessage(error) })
    if (redirectTo) query.set('redirect', redirectTo)
    redirect(`/login?${query.toString()}`)
  }

  redirect(destination)
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

export async function requestPasswordReset(formData: FormData) {
  const email = formData.get('email') as string

  const service = createServiceClient()

  const { data, error } = await service.auth.admin.generateLink({
    type: 'recovery',
    email,
  })

  // No revelamos si el email existe o no: generamos el link nosotros mismos
  // (service role) y lo mandamos por nuestro propio SMTP. admin.generateLink
  // no es compatible con el flujo PKCE que usa este proyecto (confirmado:
  // github.com/supabase/auth-js/issues/767) — el `action_link` que devuelve
  // apunta al dominio de Supabase y no sirve para nuestro /auth/confirm.
  // En cambio usamos el `hashed_token` en crudo para armar nuestro propio
  // link, verificado ahi con verifyOtp (no exchangeCodeForSession).
  if (!error && data?.properties?.hashed_token) {
    const actionLink = `${getAppUrl()}/auth/confirm?token_hash=${data.properties.hashed_token}&type=recovery&next=/reset-password`
    try {
      await sendPasswordResetEmail({ to: email, actionLink })
    } catch (err) {
      console.error('Error enviando email de recuperacion de contraseña', err)
    }
  }

  // Mensaje generico siempre (exista o no el email) para no revelar que
  // direcciones estan registradas.
  redirect(`/forgot-password?message=${encodeURIComponent('Si el email existe en nuestra base, te enviamos un link para restablecer tu contraseña')}`)
}
