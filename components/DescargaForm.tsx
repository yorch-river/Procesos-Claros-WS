"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { solicitarDescarga, type DescargaState } from "@/app/recursos/actions";
import CampoTieneErp from "@/components/CampoTieneErp";
import { FiguraDesenredo } from "@/components/Figuras";
import { site } from "@/lib/site";
import type { Recurso } from "@/content/recursos";

const estadoInicial: DescargaState = { status: "idle" };

const claseEtiqueta = "mb-2 block font-mono text-[13px] text-gris";
const claseCampo =
  "w-full border-[1.5px] border-[#C9CBCF] bg-white px-4 py-3 text-lg outline-none transition-colors placeholder:text-[#8C9097] focus:border-tinta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento";

function BotonEnviar() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex min-h-[60px] w-full items-center justify-between gap-3 bg-acento px-6 text-lg font-semibold text-white transition-colors hover:bg-acento-oscuro disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Preparando…" : "Descargar el test"}
      <span aria-hidden="true">↓</span>
    </button>
  );
}

const campos = [
  { name: "nombre", label: "Nombre", type: "text", placeholder: "Tu nombre", autoComplete: "name" },
  { name: "empresa", label: "Empresa", type: "text", placeholder: "Nombre de tu empresa", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", placeholder: "tu@empresa.com", autoComplete: "email" },
] as const;

export default function DescargaForm({ recurso }: { recurso: Recurso }) {
  const [state, formAction] = useActionState(solicitarDescarga, estadoInicial);

  if (state.status === "success") {
    return (
      <div className="border-t-2 border-tinta bg-papel p-8 sm:p-10">
        <FiguraDesenredo className="mb-6 h-20 w-20" />
        <h2 className="mb-3 text-3xl font-bold tracking-[-0.022em]">
          Listo, aquí tienes tu test.
        </h2>
        <p className="mb-8 text-lg text-tinta-suave">
          Ábrelo en Excel o Google Sheets y parte por la hoja «Inicio».
        </p>
        <a
          href={recurso.archivo}
          download={recurso.nombreArchivo}
          className="flex min-h-[60px] items-center justify-between gap-3 bg-tinta px-6 text-lg font-semibold text-white transition-colors hover:bg-acento"
        >
          Descargar {recurso.titulo.toLowerCase()}
          <span aria-hidden="true">↓</span>
        </a>
        <p className="mt-3 font-mono text-[13px] text-gris">{recurso.formato}</p>

        {/* El paso que convierte la descarga en conversación. Va acá y no en
            un correo porque el archivo se entrega en pantalla: si no se pide
            el reenvío ahora, no hay otro momento para pedirlo. */}
        <div className="mt-10 border-t-2 border-tinta pt-7">
          <p className={`${claseEtiqueta} mb-3`}>El paso siguiente</p>
          <h3 className="mb-3 text-2xl font-bold leading-tight tracking-[-0.018em]">
            ¿Quieres revisarlo conmigo?
          </h3>
          <p className="mb-5 text-lg leading-relaxed text-tinta-suave">
            Complétalo y envíame el archivo. Reviso tu resultado antes de
            hablar y agendamos 30 minutos para revisar los puntos débiles de
            tu operación, sin costo.
          </p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Resultado del test de madurez")}`}
            className="inline-block break-all text-lg font-bold underline underline-offset-4 hover:text-acento"
          >
            {site.email}
          </a>
          <p className="mt-3 text-[15px] text-gris">
            Escríbeme con el Excel adjunto. Si tu correo no se abre al tocar la
            dirección, cópiala.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="border-t-2 border-tinta bg-papel p-6 sm:p-10">
      <form action={formAction} className="space-y-6">
        {state.status === "error" && (
          <p
            role="alert"
            className="flex gap-3 border-[1.5px] border-acento bg-white p-4 text-[15px] text-acento-oscuro"
          >
            <span aria-hidden="true" className="font-bold">!</span>
            {state.message}
          </p>
        )}

        {campos.map((c) => (
          <div key={c.name}>
            <label htmlFor={`descarga-${c.name}`} className={claseEtiqueta}>
              {c.label}
            </label>
            <input
              id={`descarga-${c.name}`}
              name={c.name}
              type={c.type}
              required
              autoComplete={c.autoComplete}
              placeholder={c.placeholder}
              className={claseCampo}
            />
          </div>
        ))}

        <CampoTieneErp idPrefijo="descarga-" etiquetaClase={claseEtiqueta} />

        {/* Trampa para bots: invisible para personas, irresistible para spam. */}
        <div aria-hidden="true" className="absolute left-[-9999px]">
          <label htmlFor="descarga-sitio-web">No completar</label>
          <input id="descarga-sitio-web" name="sitio-web" type="text" tabIndex={-1} />
        </div>

        <BotonEnviar />

        {/* Antes decía "tus datos no se comparten con nadie", lo que no era
            exacto: el aviso de descarga pasa por Vercel y Resend. */}
        <p className="text-[13px] leading-relaxed text-gris">
          Te escribiré solo si tengo algo útil que contarte sobre tu resultado.
          No vendo ni cedo tus datos.{" "}
          <Link
            href="/privacidad"
            className="underline underline-offset-4 hover:text-acento"
          >
            Cómo trato tus datos
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
