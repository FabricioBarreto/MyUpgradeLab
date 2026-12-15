// Pagina de venta de un solo producto: la guia "Automatizacion con IA: n8n y Make sin codigo".
// Va en src/app/(public)/automatizacion/page.tsx -> queda en /automatizacion.
// Es estatica (no consulta Supabase): el cobro lo sigue haciendo la pagina del curso,
// que ya tiene Checkout Pro de Mercado Pago probado en produccion.
import Link from "next/link"
import type { Metadata } from "next"
import { formatPrice } from "@/lib/format"

const PRECIO = 8000
const CURSO_URL = "/cursos/automatizacion-n8n-make"

export const metadata: Metadata = {
  title: "Automatizá con IA sin programar: guía de n8n y Make",
  description:
    "Guía práctica en español para armar automatizaciones con IA en n8n y Make, con un caso completo de recordatorios por WhatsApp. Pago único con Mercado Pago, acceso al instante.",
  openGraph: {
    title: "Automatizá con IA sin programar: guía de n8n y Make",
    description: "Pago único con Mercado Pago. Leé el capítulo 1 gratis antes de comprar.",
  },
}

const CAPITULOS = [
  "Qué es automatizar con IA (y qué no)",
  "n8n vs Make: cuál elegir según tu caso",
  "Primeros pasos, con cuentas gratuitas",
  "Caso guiado completo: recordatorios de turnos por WhatsApp",
  "Sumar IA al flujo: clasificar, resumir y redactar",
  "Automatizaciones que le podés ofrecer a negocios locales",
  "Errores comunes y límites",
  "Cómo seguir después de la guía",
  "Recursos y enlaces",
]

const PARA_QUIEN = [
  "Freelancers y devs que quieren sumar un servicio nuevo sin aprender otro lenguaje.",
  "Dueños de negocios que pierden horas contestando lo mismo por WhatsApp.",
  "Estudiantes que quieren un proyecto real para mostrar.",
]

const IDEAS = [
  { que: "Recordatorios de turno por WhatsApp", para: "Talleres, peluquerías, consultorios" },
  { que: "Clasificar mensajes entrantes con IA", para: "Negocios con mucho WhatsApp" },
  { que: "Ventas sincronizadas con una planilla", para: "Kioscos y comercios chicos" },
  { que: "Publicación automática en redes", para: "Negocios con calendario de contenido" },
]

const PREGUNTAS = [
  {
    p: "¿Necesito saber programar?",
    r: "No. Todo se arma con bloques visuales en n8n o Make. La guía explica cada paso.",
  },
  {
    p: "¿Cómo pago?",
    r: "Con Mercado Pago: tarjeta de crédito, débito o saldo. Es un pago único, sin suscripción ni débitos futuros.",
  },
  {
    p: "¿Cuándo tengo acceso?",
    r: "Apenas Mercado Pago aprueba el pago. Descargás el PDF desde tu cuenta, sin esperar a nadie.",
  },
  {
    p: "¿Puedo verlo antes de comprar?",
    r: "Sí. El capítulo 1 se lee gratis en la página del curso, sin crear cuenta.",
  },
  {
    p: "¿Es un curso en video?",
    r: "No. Es una guía escrita en PDF, corta y al grano, para leer a tu ritmo y tener a mano mientras armás el flujo.",
  },
]

export default function AutomatizacionVentaPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-teal-200/40 blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl px-6 pb-16 pt-20 text-center">
          <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
            Guía práctica · Pago único
          </span>
          <h1 className="mt-5 text-3xl font-semibold leading-tight text-neutral-900 sm:text-5xl">
            Automatizá tareas con IA sin escribir código
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-neutral-600">
            Aprendé a armar flujos en n8n y Make que trabajan solos, con un caso real paso a paso:
            recordatorios de turnos por WhatsApp.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={`${CURSO_URL}#comprar`}
              className="w-full rounded-md bg-neutral-900 px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800 sm:w-auto"
            >
              Comprar por {formatPrice(PRECIO)}
            </Link>
            <Link
              href={CURSO_URL}
              className="w-full rounded-md border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 sm:w-auto"
            >
              Leer el capítulo 1 gratis
            </Link>
          </div>
          <p className="mt-4 text-xs text-neutral-500">
            Pagás con Mercado Pago y descargás el PDF al instante.
          </p>
        </div>
      </section>

      {/* Problema */}
      <section className="border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6 py-14">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Si hacés lo mismo a mano todos los días, se puede automatizar
          </h2>
          <p className="mt-4 text-neutral-700">
            Confirmar turnos, contestar las mismas preguntas, pasar ventas a una planilla. Son
            tareas chicas que se comen horas. Con n8n o Make las armás una vez y corren solas, y
            con IA el flujo además entiende y redacta mensajes.
          </p>
        </div>
      </section>

      {/* Que incluye */}
      <section className="mx-auto max-w-3xl px-6 py-14">
        <h2 className="text-2xl font-semibold text-neutral-900">Qué incluye la guía</h2>
        <ol className="mt-6 space-y-3">
          {CAPITULOS.map((c, i) => (
            <li key={c} className="flex gap-4 rounded-lg border border-neutral-200 p-4">
              <span className="font-mono text-sm text-teal-700">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-neutral-800">{c}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Para quien */}
      <section className="border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6 py-14">
          <h2 className="text-2xl font-semibold text-neutral-900">Para quién es</h2>
          <ul className="mt-6 space-y-3">
            {PARA_QUIEN.map((t) => (
              <li key={t} className="flex gap-3 text-neutral-700">
                <span className="text-teal-600">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ideas para vender */}
      <section className="mx-auto max-w-3xl px-6 py-14">
        <h2 className="text-2xl font-semibold text-neutral-900">
          Automatizaciones que podés ofrecer a negocios
        </h2>
        <p className="mt-3 text-neutral-600">
          La guía trae ideas concretas, con precios orientativos del mercado argentino y cómo
          presentarlas sin hablar de &quot;nodos&quot;.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {IDEAS.map((idea) => (
            <div key={idea.que} className="rounded-lg border border-neutral-200 p-4">
              <p className="font-medium text-neutral-900">{idea.que}</p>
              <p className="mt-1 text-sm text-neutral-500">{idea.para}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Precio */}
      <section className="border-t border-neutral-100 bg-neutral-900 text-white">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold">Un solo pago, tuyo para siempre</h2>
          <p className="mt-4 text-5xl font-semibold">{formatPrice(PRECIO)}</p>
          <p className="mt-2 text-sm text-neutral-300">
            PDF descargable · Sin suscripción · Tarjeta, débito o saldo de Mercado Pago
          </p>
          <Link
            href={`${CURSO_URL}#comprar`}
            className="mt-8 inline-block rounded-md bg-white px-8 py-3 text-sm font-medium text-neutral-900 hover:bg-neutral-100"
          >
            Comprar ahora
          </Link>
        </div>
      </section>

      {/* Preguntas */}
      <section className="mx-auto max-w-3xl px-6 py-14">
        <h2 className="text-2xl font-semibold text-neutral-900">Preguntas frecuentes</h2>
        <div className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
          {PREGUNTAS.map((q) => (
            <details key={q.p} className="group py-4">
              <summary className="cursor-pointer list-none font-medium text-neutral-900">
                {q.p}
              </summary>
              <p className="mt-2 text-neutral-600">{q.r}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-500">
          Al comprar aceptás los{" "}
          <Link href="/terminos" className="underline">
            términos
          </Link>{" "}
          y la{" "}
          <Link href="/reembolsos" className="underline">
            política de reembolsos
          </Link>
          .
        </p>
      </section>
    </div>
  )
}
