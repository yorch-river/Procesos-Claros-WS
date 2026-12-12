import Link from "next/link";

/**
 * Casilla de consentimiento para el tratamiento de datos (Ley 21.719).
 *
 * Va sin marcar y es obligatoria: el consentimiento tiene que ser un acto
 * expreso de la persona, no algo que se da por hecho al enviar. El servidor
 * la vuelve a revisar, porque `required` en el navegador se puede saltar.
 *
 * Vive en un componente compartido para que el texto sea idéntico en los dos
 * formularios y coincida con lo que declara /privacidad.
 */
export const VALOR_CONSENTIMIENTO = "si";

export default function CampoConsentimiento({
  idPrefijo = "",
  finalidad,
}: {
  /** Distingue los ids cuando hay más de un formulario en la misma página. */
  idPrefijo?: string;
  /** Para qué se usan los datos en este formulario, en una frase corta. */
  finalidad: string;
}) {
  const id = `${idPrefijo}consentimiento`;
  return (
    <div className="flex gap-3">
      <input
        id={id}
        name="consentimiento"
        type="checkbox"
        value={VALOR_CONSENTIMIENTO}
        required
        className="mt-1 h-[18px] w-[18px] flex-none accent-acento"
      />
      <label htmlFor={id} className="text-[15px] leading-snug text-tinta-suave">
        Acepto que Procesos Claros use mis datos para {finalidad}, según la{" "}
        <Link
          href="/privacidad"
          className="underline underline-offset-4 hover:text-acento"
        >
          política de privacidad
        </Link>
        . No se venden ni se ceden, y puedo pedir que se eliminen cuando
        quiera.
      </label>
    </div>
  );
}
