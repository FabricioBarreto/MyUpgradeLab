import Link from "next/link"
import { RegisterForm } from "./register-form"

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; intent?: string }>
}) {
  const params = await searchParams
  const isAffiliate = params.intent === "affiliate"

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-sm space-y-6 rounded-lg border border-neutral-200 bg-white p-8 shadow-sm">
        <div className="space-y-1 text-center">
          <h1 className="text-xl font-semibold text-neutral-900">
            {isAffiliate ? "Registrate como afiliado" : "Crear cuenta"}
          </h1>
          <p className="text-sm text-neutral-500">
            {isAffiliate
              ? "Creá tu cuenta para conseguir tu link y empezar a ganar comisiones."
              : "Registrate en UpgradeLab"}
          </p>
        </div>

        <RegisterForm isAffiliate={isAffiliate} initialError={params.error} />

        <p className="text-center text-sm text-neutral-500">
          Ya tenes cuenta?{" "}
          <Link href="/login" className="font-medium text-neutral-900 hover:underline">
            Inicia sesion
          </Link>
        </p>
      </div>
    </div>
  )
}
