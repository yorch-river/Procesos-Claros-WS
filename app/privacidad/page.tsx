import EncabezadoPagina from "@/components/EncabezadoPagina";
import { pageMetadata } from "@/lib/seo";
import { contenedor, rotulo, tituloSeccion } from "@/lib/estilos";
import {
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

const claseParrafo = "mb-5 text-lg leading-relaxed text-tinta-suave";
const claseSeccion = "mt-16 scroll-mt-28";

export default function PrivacidadPage() {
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
          <section className={claseSeccion} id="responsable">
            <p className={`${rotulo} mb-5`}>01 / Quién trata tus datos</p>
            <h2 className={`${tituloSeccion} mb-7`}>Responsable</h2>
            <p className={claseParrafo}>
              El responsable del tratamiento es {responsable.nombre}, que opera
              bajo el nombre {responsable.nombreFantasia}.
            </p>
            <ul className="border-t border-linea">
              {[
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
              El sitio no usa cookies. Para saber cuántas personas lo visitan y
              qué páginas leen, uso Vercel Web Analytics, que no usa cookies ni
              guarda datos que te identifiquen. Los únicos datos personales que
              recojo son los que escribes tú en estos formularios.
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
              No vendo ni cedo tus datos a terceros. Sí los procesan los
              proveedores que hacen funcionar el sitio y el correo:{" "}
              {encargados.map((e) => e.nombre).join(" y ")}, en{" "}
              {[...new Set(encargados.map((e) => e.pais))].join(" y ")}.
              Como están fuera de Chile, tus datos salen del país para
              prestarte el servicio que pediste.
            </p>
          </section>

          <section className={claseSeccion} id="derechos">
            <p className={`${rotulo} mb-5`}>04 / Tus derechos</p>
            <h2 className={`${tituloSeccion} mb-7`}>Qué puedes pedirme</h2>
            <p className={claseParrafo}>
              Tienes derecho de {derechos.slice(0, -1).join(", ").toLowerCase()}{" "}
              y {derechos.at(-1)?.toLowerCase()} sobre tus datos. Para
              ejercerlos, escríbeme a{" "}
              <a
                href={`mailto:${responsable.email}`}
                className="font-semibold underline underline-offset-4 hover:text-acento"
              >
                {responsable.email}
              </a>
              .
            </p>
          </section>

          <p className="mt-16 border-t border-linea pt-6 font-mono text-[13px] text-gris">
            Última actualización: {vigenciaPolitica}
          </p>
        </div>
      </div>
    </>
  );
}
