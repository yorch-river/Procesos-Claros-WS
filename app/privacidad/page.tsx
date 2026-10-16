import Link from "next/link";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import { pageMetadata } from "@/lib/seo";
import { contenedor, rotulo, tituloSeccion } from "@/lib/estilos";
import {
  PENDIENTE,
  derechos,
  encargados,
  responsable,
  tratamientos,
  vigenciaPolitica,
} from "@/content/legal";

export const metadata = pageMetadata({
  title: "Política de privacidad",
  description:
    "Qué datos personales recoge este sitio, para qué los uso, con quién los comparto, cuánto los conservo y cómo puedes ejercer tus derechos.",
  path: "/privacidad",
});

/**
 * Muestra un dato legal, o lo señala en rojo si todavía falta.
 *
 * Un hueco silencioso en una política de privacidad es peor que no tenerla:
 * aparenta cumplimiento sin darlo. Mientras el dato no esté, se ve.
 */
function Dato({ valor }: { valor: string }) {
  if (valor !== PENDIENTE) return <>{valor}</>;
  return (
    <mark className="bg-[#FFE8E0] px-1.5 font-mono text-[13px] font-semibold text-[#8A2B12]">
      PENDIENTE DE COMPLETAR
    </mark>
  );
}

const claseParrafo = "mb-5 text-lg leading-relaxed text-tinta-suave";
const claseSeccion = "mt-16 scroll-mt-28";

export default function PrivacidadPage() {
  const hayPendientes = [
    responsable.rut,
    responsable.domicilio,
    responsable.comuna,
  ].includes(PENDIENTE);

  return (
    <>
      <EncabezadoPagina
        migas={[{ name: "Política de privacidad", path: "/privacidad" }]}
        rotulo="Privacidad"
        titulo="Política de privacidad"
        bajada={
          <p>
            Este sitio recoge datos personales en dos formularios. Acá está,
            sin rodeos, qué recojo, para qué, con quién lo comparto, cuánto lo
            guardo y cómo puedes pedirme que deje de hacerlo.
          </p>
        }
      />

      <div className={`${contenedor} pb-20 pt-10 lg:pb-28`}>
        <div className="max-w-[760px]">
          {hayPendientes && (
            <aside className="mb-12 border-l-4 border-[#8A2B12] bg-[#FFF4F0] p-6">
              <p className="mb-2 font-mono text-[13px] font-semibold text-[#8A2B12]">
                BORRADOR · NO PUBLICAR ASÍ
              </p>
              <p className="text-lg leading-relaxed text-tinta-suave">
                Faltan datos de identificación obligatorios. Complétalos en{" "}
                <code className="font-mono text-[15px]">content/legal.ts</code>{" "}
                antes de que esta página salga a producción, y haz revisar el
                texto por un abogado.
              </p>
            </aside>
          )}

          <section className={claseSeccion} id="responsable">
            <p className={`${rotulo} mb-5`}>01 / Quién trata tus datos</p>
            <h2 className={`${tituloSeccion} mb-7`}>Responsable</h2>
            <p className={claseParrafo}>
              El responsable del tratamiento es {responsable.nombre}, que opera
              bajo el nombre {responsable.nombreFantasia}.
            </p>
            <ul className="border-t border-linea">
              {[
                ["RUT", <Dato key="rut" valor={responsable.rut} />],
                ["Domicilio", <Dato key="dom" valor={responsable.domicilio} />],
                ["Comuna", <Dato key="com" valor={responsable.comuna} />],
                ["País", responsable.pais],
                [
                  "Correo de contacto",
                  <a
                    key="mail"
                    href={`mailto:${responsable.email}`}
                    className="underline underline-offset-4 hover:text-acento"
                  >
                    {responsable.email}
                  </a>,
                ],
              ].map(([etiqueta, valor], i) => (
                <li
                  key={i}
                  className="flex flex-wrap gap-x-6 gap-y-1 border-b border-linea py-4"
                >
                  <span className={`${rotulo} w-[190px] flex-none pt-1`}>
                    {etiqueta}
                  </span>
                  <span className="min-w-0 text-lg">{valor}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={claseSeccion} id="que-recojo">
            <p className={`${rotulo} mb-5`}>02 / Qué recojo y para qué</p>
            <h2 className={`${tituloSeccion} mb-7`}>Tratamientos</h2>
            <p className={claseParrafo}>
              El sitio no usa cookies de terceros, no tiene herramientas de
              analítica ni de publicidad, y las tipografías se sirven desde
              este mismo dominio. Los únicos datos personales que recojo son
              los que escribes tú en estos formularios.
            </p>
            {tratamientos.map((t) => (
              <div key={t.id} className="mt-10 border-t-2 border-tinta pt-7">
                <h3 className="mb-6 text-2xl font-bold tracking-[-0.018em]">
                  {t.titulo}
                </h3>
                <dl className="grid gap-y-5">
                  {[
                    ["Datos", t.datos.join(" · ")],
                    ["Finalidad", t.finalidad],
                    ["Base de licitud", t.baseLicitud],
                    ["Conservación", t.conservacion],
                  ].map(([etiqueta, valor]) => (
                    <div
                      key={etiqueta}
                      className="flex flex-wrap gap-x-6 gap-y-1"
                    >
                      <dt className={`${rotulo} w-[190px] flex-none pt-1`}>
                        {etiqueta}
                      </dt>
                      <dd className="min-w-0 flex-1 text-lg leading-relaxed text-tinta-suave">
                        {valor}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </section>

          <section className={claseSeccion} id="con-quien">
            <p className={`${rotulo} mb-5`}>03 / Con quién los comparto</p>
            <h2 className={`${tituloSeccion} mb-7`}>
              Encargados y transferencia internacional
            </h2>
            <p className={claseParrafo}>
              No vendo ni cedo tus datos a terceros. Sí los procesan dos
              proveedores que hacen funcionar el sitio y el correo. Ambos están
              en Estados Unidos, de modo que tus datos salen de Chile: esa
              transferencia es necesaria para prestarte el servicio que pediste
              al enviar el formulario.
            </p>
            <ul className="border-t border-linea">
              {encargados.map((e) => (
                <li key={e.nombre} className="border-b border-linea py-6">
                  <p className="mb-1 text-xl font-bold tracking-[-0.01em]">
                    {e.nombre}
                  </p>
                  <p className="mb-2 text-lg text-tinta-suave">{e.rol}</p>
                  <p className="font-mono text-[13px] text-gris">
                    {e.pais} ·{" "}
                    <a
                      href={e.politica}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-acento"
                    >
                      su política de privacidad
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className={claseSeccion} id="derechos">
            <p className={`${rotulo} mb-5`}>04 / Tus derechos</p>
            <h2 className={`${tituloSeccion} mb-7`}>Qué puedes exigirme</h2>
            <p className={claseParrafo}>
              La ley te reconoce estos derechos sobre tus datos. Para ejercer
              cualquiera de ellos, escríbeme a{" "}
              <a
                href={`mailto:${responsable.email}`}
                className="font-semibold underline underline-offset-4 hover:text-acento"
              >
                {responsable.email}
              </a>
              . No necesitas explicar por qué.
            </p>
            <ul className="border-t border-linea">
              {derechos.map((d) => (
                <li
                  key={d.nombre}
                  className="flex flex-wrap gap-x-6 gap-y-1 border-b border-linea py-4"
                >
                  <span className={`${rotulo} w-[190px] flex-none pt-1`}>
                    {d.nombre}
                  </span>
                  <span className="min-w-0 flex-1 text-lg text-tinta-suave">
                    {d.texto}
                  </span>
                </li>
              ))}
            </ul>
            <p className={`${claseParrafo} mt-7`}>
              Si consideras que no he respondido bien, puedes reclamar ante la
              autoridad de protección de datos personales.
            </p>
          </section>

          <section className={claseSeccion} id="seguridad">
            <p className={`${rotulo} mb-5`}>05 / Seguridad y cambios</p>
            <h2 className={`${tituloSeccion} mb-7`}>Un par de cosas más</h2>
            <p className={claseParrafo}>
              Los datos viajan cifrados y solo yo accedo a los correos que
              generan los formularios. No los uso para perfilar ni para tomar
              decisiones automatizadas sobre ti.
            </p>
            <p className={claseParrafo}>
              Si cambio esta política, actualizaré la fecha de abajo. Los
              cambios relevantes se aplican desde su publicación.
            </p>
            <p className="mt-10 border-t border-linea pt-6 font-mono text-[13px] text-gris">
              Última actualización: {vigenciaPolitica}
            </p>
            <p className="mt-6">
              <Link
                href="/contacto"
                className="font-semibold underline underline-offset-4 hover:text-acento"
              >
                ¿Tienes una duda sobre esto? Escríbeme{" "}
                <span aria-hidden="true">→</span>
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
