/**
 * Datos del responsable y del tratamiento de datos personales.
 *
 * Alimenta /privacidad y la identificación del pie de página. Vive acá para
 * que la política describa lo que el sitio realmente hace: si mañana se suma
 * un servicio externo que recibe datos, se agrega a `encargados` y la página
 * se actualiza sola.
 *
 * ──────────────────────────────────────────────────────────────────────────
 * PENDIENTE ANTES DE PUBLICAR
 * `rut` y `domicilio` están sin completar a propósito: son datos legales y no
 * corresponde inventarlos. Mientras tengan el valor PENDIENTE, la página los
 * muestra como un aviso visible en vez de disimularlos.
 * ──────────────────────────────────────────────────────────────────────────
 */

/** Marca un dato que falta. La página lo destaca en vez de ocultarlo. */
export const PENDIENTE = "PENDIENTE" as const;

export const responsable = {
  nombre: "Jorge Rivera del Valle",
  nombreFantasia: "Procesos Claros",
  rut: PENDIENTE,
  domicilio: PENDIENTE,
  comuna: PENDIENTE,
  pais: "Chile",
  email: "jorge@procesosclaros.cl",
};

/** Última revisión del texto. Se muestra al pie de la política. */
export const vigenciaPolitica = "12 de diciembre de 2026";

export type Tratamiento = {
  id: string;
  titulo: string;
  datos: string[];
  finalidad: string;
  baseLicitud: string;
  conservacion: string;
};

/*
 * Cada formulario del sitio es un tratamiento distinto y se declara por
 * separado: la ley exige informar la finalidad específica, no una genérica.
 * Los plazos de conservación son una propuesta razonable; ajústalos a cómo
 * trabajas de verdad, porque son exigibles.
 */
export const tratamientos: Tratamiento[] = [
  {
    id: "contacto",
    titulo: "Formulario de contacto",
    datos: [
      "Nombre",
      "Empresa",
      "Correo electrónico",
      "Si la empresa ya usa un ERP",
      "El mensaje que escribes",
    ],
    finalidad:
      "Responder tu consulta y, si corresponde, coordinar una sesión de diagnóstico.",
    baseLicitud:
      "Tu consentimiento, que otorgas al marcar la casilla de aceptación del formulario, y las gestiones previas a una eventual prestación de servicios.",
    conservacion:
      "24 meses desde el último contacto, salvo que pidas la supresión antes.",
  },
  {
    id: "descarga",
    titulo: "Descarga del test de madurez",
    datos: [
      "Nombre",
      "Empresa",
      "Correo electrónico",
      "Si la empresa ya usa un ERP",
    ],
    finalidad:
      "Entregarte el test, saber a qué tipo de empresa le resulta útil y escribirte si tengo algo pertinente que comentarte sobre tu resultado.",
    baseLicitud: "Tu consentimiento, que otorgas al marcar la casilla de aceptación del formulario.",
    conservacion:
      "24 meses desde la descarga, salvo que pidas la supresión antes.",
  },
];

export type Encargado = {
  nombre: string;
  rol: string;
  pais: string;
  politica: string;
};

/*
 * Terceros que acceden a los datos por prestar un servicio. Declararlos es
 * obligatorio, y además corrige una afirmación que el sitio hacía antes
 * ("tus datos no se comparten con nadie"), que no era exacta.
 */
export const encargados: Encargado[] = [
  {
    nombre: "Vercel Inc.",
    rol: "Alojamiento del sitio y procesamiento del envío de los formularios.",
    pais: "Estados Unidos",
    politica: "https://vercel.com/legal/privacy-policy",
  },
  {
    nombre: "Resend (Plus Five Five, Inc.)",
    rol: "Envío de los avisos por correo electrónico que generan los formularios.",
    pais: "Estados Unidos",
    politica: "https://resend.com/legal/privacy-policy",
  },
];

/** Los cinco derechos que la ley reconoce al titular de los datos. */
export const derechos = [
  {
    nombre: "Acceso",
    texto:
      "Saber si trato datos tuyos, cuáles son y obtener una copia de ellos.",
  },
  {
    nombre: "Rectificación",
    texto: "Corregir o completar tus datos si están erróneos o desactualizados.",
  },
  {
    nombre: "Supresión",
    texto: "Pedir que elimine tus datos, en los casos que la ley contempla.",
  },
  {
    nombre: "Oposición",
    texto: "Pedir que deje de tratar tus datos para una finalidad determinada.",
  },
  {
    nombre: "Portabilidad",
    texto:
      "Recibir tus datos en un formato estructurado, o que se los entregue a otro responsable.",
  },
];
