"use client"

import { useActionState, useRef, useState } from "react"
import { signUp, type SignUpState } from "@/lib/actions/auth"

const inputClass =
  "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"

export function RegisterForm({ isAffiliate, initialError }: { isAffiliate: boolean; initialError?: string }) {
  const [state, formAction, pending] = useActionState<SignUpState, FormData>(signUp, {
    error: initialError,
  })
  const [clientError, setClientError] = useState<string | null>(null)
  const confirmRef = useRef<HTMLInputElement>(null)

  // Si las contraseñas no coinciden, no mandamos el formulario: se conserva
  // todo lo que la persona ya escribio y solo se vacia la confirmacion.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget)
    if (data.get("password") !== data.get("confirmPassword")) {
      event.preventDefault()
      setClientError("Las contraseñas no coinciden. Volvé a escribir la confirmación.")
      if (confirmRef.current) {
        confirmRef.current.value = ""
        confirmRef.current.focus()
      }
      return
    }
    setClientError(null)
  }

  const error = clientError ?? state.error

  return (
    <form action={formAction} onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      {isAffiliate && <input type="hidden" name="intent" value="affiliate" />}
      <div className="space-y-1">
        <label htmlFor="fullName" className="text-sm font-medium text-neutral-700">
          Nombre completo
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          defaultValue={state.fields?.fullName}
          className={inputClass}
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="email" className="text-sm font-medium text-neutral-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state.fields?.email}
          className={inputClass}
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="password" className="text-sm font-medium text-neutral-700">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          className={inputClass}
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="confirmPassword" className="text-sm font-medium text-neutral-700">
          Confirmar contraseña
        </label>
        <input
          ref={confirmRef}
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          onInput={() => setClientError(null)}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-neutral-900 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-60"
      >
        {pending ? "Creando cuenta..." : isAffiliate ? "Crear cuenta y conseguir mi link" : "Crear cuenta"}
      </button>
    </form>
  )
}
