import Image from "next/image";
import Link from "next/link";
import CtaFinal from "@/components/CtaFinal";
import EncabezadoPagina from "@/components/EncabezadoPagina";
import { FiguraMapaProcesos } from "@/components/Figuras";
import { pageMetadata } from "@/lib/seo";
import {
  botonPrimario,
  contenedor,
  enlaceSubrayado,
  rotulo,
  tituloSeccion,
} from "@/lib/estilos";

export const metadata = pageMetadata({
  title: "Mapa operativo: cómo opera de verdad tu empresa, en un solo lugar",
  description:
    "Demo interactiva con una distribuidora ficticia: procesos, roles, sistemas y datos conectados para ver brechas y anticipar el impacto de cualquier cambio.",
  path: "/mapa-operativo",
});

/** La demo es un HTML estático en public/: se reemplaza sin tocar el sitio. */
const DEMO = "/demo/mapa-operativo.html";

const queMuestra = [
  {
    titulo: "El mapa completo",
    texto:
      "Los macroprocesos y la red que los conecta en una sola vista, incluidos los que hoy funcionan sin reglas escritas.",
  },
  {
    titulo: "Cada proceso, paso a paso",
    texto:
      "Quién hace qué, en qué sistema y con qué documento. En tres niveles de detalle: para la gerencia, para el equipo y para quien configura el sistema.",
  },
  {
    titulo: "Las brechas a la vista",
    texto:
      "Cada paso dice si está vigente, si tiene una brecha o si es un parche transitorio, con la evidencia que lo respalda.",
  },
  {
    titulo: "El impacto de un cambio",
    texto:
      "Si cambias cómo se toma un pedido, el mapa muestra qué procesos, datos y personas se ven afectados antes de que pase.",
  },
  {
    titulo: "Quién toca cada dato",
    texto:
      "Inventario, pedidos, facturas, cuentas por cobrar: qué proceso los crea, cuál los modifica y cuál los lee.",
  },
  {
    titulo: "Las preguntas abiertas",
    texto:
      "Lo que aún falta decidir queda escrito junto al proceso, en vez de perderse en una reunión.",
  },
];

export default function MapaOperativoPage() {
  return (
    <>
      <EncabezadoPagina
        migas={[{ name: "Mapa operativo", path: "/mapa-operativo" }]}
        rotulo="Demo"
        titulo="Cómo opera de verdad tu empresa, en un solo lugar."
        bajada={
          <p>
            Un mapa vivo que conecta procesos, roles, sistemas y datos. Sirve
            para ver dónde están las brechas y saber qué se mueve antes de
            cambiar algo. Esta demo usa una distribuidora ficticia, pero el
            mapa se arma con los procesos reales de tu empresa.
          </p>
        }
        aside={<FiguraMapaProcesos className="h-32 w-32 sm:h-40 sm:w-40" />}
      />

      {/* Vista previa y acceso a la demo */}
      <section className={`${contenedor} pt-16 lg:pt-24`}>
        <a
          href={DEMO}
          className="group block border-2 border-tinta transition-colors hover:border-acento"
        >
          <Image
            src="/images/demo-mapa-operativo.png"
            alt="Vista de la demo: red sistémica de una distribuidora, con sus macroprocesos, procesos, documentos, bases de datos y eventos conectados entre sí."
            width={1440}
            height={900}
            className="w-full"
          />
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={DEMO} className={botonPrimario}>
            Abrir la demo <span aria-hidden="true">→</span>
          </a>
          <p className="text-gris-medio">
            Se abre a pantalla completa. Funciona también en el celular.
          </p>
        </div>
      </section>

      {/* Qué muestra */}
      <section className={`${contenedor} py-20 lg:py-32`}>
        <p className={`${rotulo} mb-5`}>01 / Qué muestra</p>
        <h2 className={`${tituloSeccion} mb-14 max-w-[760px]`}>
          Lo que una pyme puede tener a la vista
        </h2>
        <ul className="grid grid-cols-1 border-t-2 border-tinta sm:grid-cols-2 lg:grid-cols-3">
          {queMuestra.map((item) => (
            <li key={item.titulo} className="border-b border-linea py-8 sm:pr-8">
              <h3 className="mb-3 text-[22px] font-bold leading-tight tracking-[-0.02em]">
                {item.titulo}
              </h3>
              <p className="text-lg leading-snug text-gris-medio">{item.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Cómo se arma */}
      <section className="bg-papel">
        <div className={`${contenedor} py-20 lg:py-28`}>
          <p className={`${rotulo} mb-5`}>02 / Cómo se arma</p>
          <h2 className={`${tituloSeccion} mb-8 max-w-[760px]`}>
            Sale del levantamiento de tus procesos, no de una plantilla
          </h2>
          <p className="max-w-[720px] text-lg leading-normal text-tinta-suave">
            Cada paso del mapa viene de entrevistas con tu equipo y de cómo se
            trabaja hoy, no de cómo debería trabajarse en teoría. Es parte de
            la{" "}
            <Link href="/servicios#sistematizacion" className={enlaceSubrayado}>
              sistematización y documentación
            </Link>{" "}
            de procesos, y se mantiene al día a medida que la operación cambia.
          </p>
        </div>
      </section>

      <CtaFinal
        title="¿Quieres ver tu empresa así?"
        description="El primer paso es el test de madurez: 15 minutos para saber dónde está el desorden."
      />
    </>
  );
}
