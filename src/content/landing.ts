/**
 * ============================================================================
 *  COPY DE LA WEB — un objeto por sección, en el mismo orden que la página.
 * ============================================================================
 *  Cambiar textos acá NUNCA requiere tocar componentes.
 *  Voz (manual HABITAR, sección 7): Hernán habla en primera persona, en voseo, directo, con opinión y con
 *  datos. El formulario habla de él en tercera persona ("agendá tu videollamada con Hernán").
 *  - Sin el título profesional (ni "Maestro Mayor de Obras" ni "M.M.O."): se vende el servicio y la marca
 *    (pedido de Hernán). Y nunca "arquitecto", "Arq.", "estudio" ni "despacho" para él.
 *  - Nunca prometer lo que no controla: plazos del municipio, aprobación del barrio, costo de obra.
 *  - Nada de "sueño", "calidad", "compromiso" o "excelencia" sin un hecho atrás. Sin emojis.
 *  Títulos: lo que va entre *asteriscos* va en ladrillo (solo títulos grandes, ≥24 px). **dobles** = negrita.
 *  Los números salen de src/data/site.ts (no escribirlos a mano acá).
 *  Marcas: [CONFIRMAR] = validar con Hernán · [PLACEHOLDER] = pendiente, no se publica.
 *
 *  La web vende UNA cosa: la videollamada con Hernán. El formulario (2 minutos, precio en pantalla) es el
 *  paso para agendarla. Cada sección contesta una duda y vuelve a ese botón.
 *
 *  FOTOS: no se cargan acá. Se suben a src/assets/img/ con el nombre que dice src/assets/img/LEEME.md y
 *  aparecen solas (foto de Hernán, de la llamada, de quien da el testimonio, capturas, renders y planos).
 * ============================================================================
 */
import { site, fmt } from "../data/site";

const callTime = `${site.call.minutes} minutos`;
const t = site.timing;
/** El botón de toda la web: siempre a cotizar el proyecto (abre el formulario / la calculadora). */
const CTA = "Quiero cotizar mi proyecto";

export const meta = {
  homeTitle: `Proyecto y plano municipal de tu casa en barrio cerrado | ${site.brandFull}`,
  homeDescription: `${site.person} y su equipo: diseño, plano municipal aprobado y dirección de obra de casas en barrios abiertos y cerrados del AMBA. Planos a distancia para todo el país.`,
  ogAlt: `${site.brandFull} · ${site.role}`,
};

export const header = {
  cta: "Agendar videollamada",
  ctaShort: "Agendar",
  home: "Inicio",
};

/**
 * El marco de la carátula (home): barra superior, rieles y barras de abajo. Los rótulos van en mono
 * mayúsculas (el CSS los pasa a mayúsculas: acá se escriben normal).
 */
export const frame = {
  navLabel: "Secciones",
  nav: [
    { label: "Proyectos", href: "#casos" },
    { label: "Servicio", href: "#servicio" },
    { label: "Proceso", href: "#proceso" },
    { label: "Preguntas", href: "#preguntas" },
  ],
  navCta: "Cotizá tu proyecto",
  navCtaShort: "Cotizar",
  /** Riel izquierdo (solo desktop). */
  clock: "Hora local",
  clockZone: "Argentina",
  whatsapp: "WhatsApp",
  tiktok: "TikTok",
  place: `${site.base.locality}, ${site.base.partido}`,
  /** Riel derecho. */
  right: [site.role, "Barrios abiertos y cerrados del AMBA", "Planos a distancia: todo el país", `© ${site.brand}`],
  /** Barra inferior (desktop): los rótulos del plano. Encabezan las filas de datos de cada caso. */
  bottom: ["Obra", "Ubicación", "Superficie", "Etapa", "Estado", "Profesional"],
  /** Barra fija del celular (aparece después del hero). */
  mobileCta: CTA,
};

export const hero = {
  /**
   * Primero, a quién le habla (filtra): la franja clara que se desliza arriba del hero (pedido de Franco,
   * v3.1). Se repite sola; los lectores de pantalla la leen una vez.
   */
  ticker: "Solo para quienes tienen lote en barrio abierto o cerrado del AMBA",
  /** Único H1 de la página. *…* = ladrillo. Corto: en el celular tiene que entrar con el video y el botón. */
  h1: "Diseño tu casa y *apruebo tu proyecto en la municipalidad*.",
  sub: "Desde el diseño de tu casa en PDF, renders y DWG, los planos de estructura e instalaciones, hasta el plano municipal aprobado con permiso y cartel de obra.",
  /**
   * Garantía (debajo de la bajada). [CONFIRMAR] qué garantía da Hernán: hasta definirla, text vacío = no se
   * muestra (en `npm run dev` se ve el lugar marcado).
   */
  guarantee: { tag: "Garantía", text: "", pending: "Garantía [CONFIRMAR con Hernán]" },
  /** Video (VSL, vertical). Archivo y póster en site.ts → video. */
  video: {
    label: `Video de ${site.person}: cómo es el proyecto de tu casa`,
    cue: "Mirá el video",
    play: "Reproducir el video con sonido",
    /** Sin video cargado: el póster va sin texto (el lugar se ve como la pantalla de la lámina). */
    pending: "",
    close: "Cerrar video",
    back: "Volver al video",
    /**
     * Ficha al lado del video vertical. meta y title se ven siempre; points (lo que cuenta el video, en
     * orden) solo desde la tablet. En el celular, al tocar play la ficha se va y el video ocupa la celda.
     */
    aside: {
      meta: "Video · 3:30",
      title: "Cómo hago el proyecto de tu casa",
      points: [
        "Los errores que terminás pagando dos veces",
        "Quién soy y con quién trabajo",
        "Las 3 etapas, del anteproyecto al cartel de obra",
        "Cómo cotizar tu proyecto en 2 minutos",
      ],
    },
  },
  ctaPrimary: CTA,
  /** Línea en mono debajo de la celda CTA. */
  ctaLine: "2 minutos · ves el precio de tus planos al terminar",
};

/** "¿Qué necesitás para poder construir?": la pregunta del que está por contratar. */
export const needs = {
  h2: "¿Qué necesitás para *poder construir*?",
  text: "Un proyecto aprobado. En barrio cerrado, primero lo aprueba el barrio con el anteproyecto; después, el municipio da el permiso de obra. Sin eso no te dejan poner un ladrillo.",
  items: [
    { n: "01", title: "Plano aprobado por el barrio", text: "Se presenta el anteproyecto y el barrio lo revisa con su reglamento: retiros, alturas, qué se puede construir." },
    { n: "02", title: "Permiso municipal", text: `Con el plano municipal firmado, el municipio da el permiso. Tarda ${t.municipio}: eso no depende de mí.` },
    { n: "03", title: "Cartel de obra", text: "Con el permiso se coloca el cartel de obra. Ahí empieza la construcción." },
  ],
  note: "Para arrancar necesito la plancheta catastral o la escritura del lote, y tus referencias.",
  cta: CTA,
};

/** Franja de redes (debajo del hero): seguidores por red. Las redes con URL en site.ts son links al perfil. */
/** [FUERA DE LA HOME desde v2.0: la carátula no tiene esta sección. El copy queda por si vuelve.] */
export const social = {
  total: site.communityTotal,
  lead: "personas siguen mis videos sobre cómo se proyecta y se construye una casa",
  followers: "seguidores",
  profile: "Ver el perfil",
  /** Orden de las redes en la franja (claves de site.ts → social). */
  networks: ["tiktok", "facebook", "instagram", "youtube"] as const,
  avatarAlt: `${site.person}, de ${site.brand}`,
};

/**
 * La videollamada: lo que se lleva la persona (la oferta de la web). Cinco cosas, cortas. La foto es la de
 * perfil de Hernán en redes: src/assets/img/hernan-avatar.(jpg|png|webp) (cuadrada). Sin foto, el perfil de
 * la marca.
 */
export const call = {
  h2: `En ${callTime} de videollamada *te llevás esto*.`,
  items: [
    { title: "El precio exacto de tu proyecto", text: "Con tu lote y tu casa, el número final." },
    { title: "Qué necesitás para poder construir", text: "Lo que pide tu barrio y lo que pide tu municipio." },
    { title: "El paso a paso para construir", text: "Qué va primero, qué después y cuánto tarda cada cosa." },
    { title: "Todos los costos aparte", text: "Colegio, timbrado y derechos de construcción de tu municipio." },
    { title: "Cuánto te sale construirla", text: "Una estimación de la obra, para que sepas dónde estás parado." },
  ],
  host: site.person,
  hostRole: `${site.brand} · ${callTime}${site.call.free ? " · sin costo" : ""}`,
  photo: "hernan-avatar",
  photoAlt: `${site.person}, de ${site.brand}`,
  photoPending: "Foto de perfil de Hernán: src/assets/img/hernan-avatar.jpg (cuadrada)",
  cta: CTA,
};

/**
 * "Lo caro no es el proyecto": los fundamentos económicos (copy adaptado de la web de Víctor Oropesa, con los
 * datos de Hernán). Los números son de REFERENCIA hasta que Hernán los confirme ([CONFIRMAR]): site.ts no
 * los tiene todavía, por eso viven acá.
 */
export const economics = {
  h2: "Lo caro no es el proyecto. Es *construir sin uno bueno*.",
  /** La cota: qué parte de lo que vas a invertir es el proyecto. */
  share: {
    tag: "Ejemplo de referencia · casa de 200 m² en barrio cerrado", // [CONFIRMAR] ejemplo
    pct: 4, // [CONFIRMAR] % del proyecto completo sobre la inversión total (referencia)
    big: "~4 %", // [CONFIRMAR]
    text: "de lo que vas a invertir en tu casa es el proyecto. Y es lo que más pesa en cómo queda.",
    project: "Proyecto completo",
    build: "La obra",
    total: "Lo que invertís en tu casa",
  },
  /** Lo que te devuelve (valores de referencia, siempre con "hasta"). [CONFIRMAR] con datos de Hernán. */
  returnsTag: "Lo que te devuelve",
  returns: [
    { dir: "up", value: "15 %", metric: "Valor de tu casa", title: "Tu casa vale más", text: "No vendés metros, vendés una casa bien pensada. Se vende y se alquila mejor." }, // [CONFIRMAR]
    { dir: "down", value: "10 %", metric: "Costo de obra", title: "Ahorrás en obra", text: "Comprás el material justo y no rompés lo que ya construiste para corregir." }, // [CONFIRMAR]
    { dir: "down", value: "20 %", metric: "Tiempo de obra", title: "Construís más rápido", text: "El que construye no improvisa ni te espera para decidir: sigue el plano." }, // [CONFIRMAR]
  ] as { dir: "up" | "down"; value: string; metric: string; title: string; text: string }[],
  upTo: "hasta",
  /** Sin un proyecto bueno → con proyecto. */
  without: "Sin un proyecto bueno",
  with: "Con proyecto",
  rows: [
    { without: "No sabés cuánto vas a gastar: cada uno te da un número y el presupuesto se estira.", with: "Sabés qué comprar y cuánto, antes de empezar." },
    { without: "El barrio no te deja arrancar sin un plano aprobado.", with: "Llegás con el anteproyecto aprobado por el barrio." },
    { without: "Aparece algo más para pagar: colegio, timbrado, derechos.", with: "Conocés todos los costos aparte antes de firmar." },
    { without: "Lo construido no coincide con el plano: sale en la inspección y se paga.", with: "Se construye lo que se aprobó." },
    { without: "El que construye improvisa: rajaduras, humedad, metros perdidos.", with: "Cada decisión está en el plano, firmado por alguien que sabe construir." },
  ],
  closing: "Todo esto tiene una misma solución: *construir con un proyecto completo*.",
  cta: CTA,
};

export const stages = {
  h2: "Tu proyecto, en *tres etapas*.",
  sub: "Contratás solo la primera, las dos primeras o el proyecto completo hasta el cartel de obra. Viviendas unifamiliares y multifamiliares.",
  /** Recorrido (línea de tiempo, de la videollamada al cartel de obra). n = número de etapa. */
  track: [
    { title: "Videollamada", time: callTime },
    { n: "01", title: "Anteproyecto", time: t.anteproyecto },
    { title: "Aprobación del barrio", time: "En barrio cerrado" },
    { n: "02", title: "Proyecto ejecutivo", time: t.ejecutivo },
    { n: "03", title: "Municipio", time: t.municipio },
    { title: "Cartel de obra", time: "Empieza la obra", end: true },
  ] as { n?: string; title: string; time: string; end?: boolean }[],
  items: [
    {
      tag: "Etapa 01",
      title: "Anteproyecto",
      time: t.anteproyecto,
      text: "Arrancamos por lo que necesitan (tus referencias de Pinterest, fotos o un croquis) y lo llevo a la planta de tu casa.",
      list: ["Planta de arquitectura", "Aberturas y materialidad", "Entrega en PDF, renders y DWG", `${site.corrections} instancias de correcciones completas`],
      note: "En barrio cerrado, con el anteproyecto se pide la aprobación del barrio.",
      /** Rótulo de la etapa (celdas etiqueta / dato). */
      /** Rótulo de la etapa: solo lo que la lista no dice (v3.0: sin repetir entrega ni correcciones). */
      facts: [["Plazo", "~1 mes"]],
    },
    {
      tag: "Etapa 02",
      title: "Proyecto ejecutivo",
      time: t.ejecutivo,
      text: "Todo lo que la obra necesita para construir lo que se diseñó, sin improvisar.",
      list: ["Replanteo de fundaciones", "Plano de estructura: vigas y losas", "Instalación sanitaria", "Instalación eléctrica", "Plano de escalera"],
      facts: [
        ["Plazo", "1 a 2 meses, según los m²"],
        ["Entrega", "PDF + DWG"], // [CONFIRMAR] formato de entrega del ejecutivo
        ["Planos", "5 planos técnicos"],
      ],
    },
    {
      tag: "Etapa 03",
      title: "Plano municipal y tramitación",
      time: `El municipio tarda ${t.municipio}. Eso no depende de mí.`,
      text: "Armo la carpeta, la firmo y la presento. Las correcciones y visados que pida el municipio van sin costo extra.",
      list: ["Carpeta municipal y firmas profesionales", "Presentación en el municipio", "Correcciones y visados, sin costo extra", "Permiso y cartel de obra"],
      facts: [
        ["Plazo", `El municipio: ${t.municipio}`],
        ["Zona", `Hasta ${site.radiusKm} km de ${site.base.locality}`],
      ],
    },
  ] as { tag: string; title: string; time: string; text: string; list: string[]; note?: string; facts: [string, string][] }[],
  includes: "Incluye",
  /** Fila de opcionales (debajo de las tres etapas). */
  optionalTag: "opcional",
  optional: [
    { title: "Dirección de obra", text: `Dentro de los ${site.radiusKm} km, sigo la obra para que se construya lo que se aprobó.` },
    { title: "Construcción", text: "Construyo solo en barrios cerrados o proyectos importantes." },
  ],
  /** Línea al lado del botón (sin precios por m²: el precio lo da la calculadora). */
  note: "El precio de tus planos lo ves al terminar el formulario, según tus m² y las etapas que elijas.",
  extra: {
    tag: "Opcional",
    title: "Dirección de obra y construcción",
    text: `Dentro de los ${site.radiusKm} km, sigo la obra para que se construya lo que se aprobó. Construyo solo en barrios cerrados o proyectos importantes.`,
  },
  /** Cómo se trabaja, en tres hechos (lo que lo diferencia en el día a día). */
  howTitle: "Cómo lo vas viendo",
  how: [
    { icon: "screen", title: "Cada entrega, explicada en video", text: "Te mando el PDF y un video grabando la pantalla, donde te explico cada parte del plano." },
    { icon: "map", title: "Tu lote, verificado antes de dibujar", text: "Lo dibujo en AutoCAD desde la plancheta o la escritura y verifico la nomenclatura y la partida." },
    { icon: "whatsapp", title: "Te contesto yo", text: "Las consultas las atiendo yo, por WhatsApp. Me devolvés audios o marcas en el PDF y ajustamos." },
  ],
  /** Título del desplegable con el paso a paso completo (process.steps). */
  stepsTitle: "Ver el paso a paso completo",
  cta: CTA,
};

/**
 * "De tu croquis a la planta profesional" (idea de Hernán, como la web de Víctor): el croquis a mano que mandó
 * el cliente de Santa Clara y la planta que se dibujó, con un deslizador para comparar. Imágenes en
 * src/assets/img/: croquis-santa-clara-pb/pa.jpg (foto del croquis, limpiada como un escaneo: no se redibujó)
 * y planta-santa-clara-pb/pa.jpg (de los PDF del anteproyecto, sin el rótulo con el nombre del cliente).
 */
export const sketch = {
  h2: "De tu croquis a *la planta profesional*.",
  sub: "Así me llegó el croquis de un cliente para su casa en Santa Clara, y así quedó la planta. Deslizá para comparar.",
  before: "Croquis del cliente",
  after: "Planta profesional",
  /** En el celular (las dos etiquetas no entran largas). */
  beforeShort: "Croquis",
  afterShort: "Planta",
  /** Un comparador por planta: clave = sufijo de las imágenes. */
  floors: [
    { key: "pb", title: "Planta baja" },
    { key: "pa", title: "Planta alta" },
  ],
  range: "Comparar el croquis del cliente con la planta profesional: {planta}",
  beforeAlt: "Croquis a mano del cliente de la casa en Santa Clara: {planta}",
  afterAlt: "Planta de arquitectura profesional de la casa en Santa Clara: {planta}",
  note: "Mandanos tu croquis, fotos o tu Pinterest: arrancamos de ahí.",
  cta: CTA,
};

/** Paso a paso (desplegable dentro de "El servicio"; también alimenta el JSON-LD HowTo y llms.txt). */
export const process = {
  h2: "Te explico cada parte del plano, *en video*.",
  /** Las 5 celdas numeradas de la home (el paso a paso completo de abajo alimenta el JSON-LD y llms.txt). */
  grid: [
    { n: "01", title: "Plancheta o escritura", text: "Me mandás la plancheta catastral o la escritura del lote, y tus referencias." },
    { n: "02", title: "Tu lote en AutoCAD", text: "Lo dibujo y verifico la nomenclatura y la partida en CartoArba, para que el plano no salga con errores." },
    { n: "03", title: "PDF + video", text: "Te mando el PDF y un video grabando la pantalla, donde te explico cada parte." },
    { n: "04", title: "Tus audios o marcas", text: `Me devolvés audios o marcas en el PDF y ajustamos. Incluye ${site.corrections} correcciones completas.` },
    { n: "05", title: "Barrio, municipio y cartel", text: `Presento en el barrio y después en el municipio (tarda ${t.municipio}), hasta el permiso y el cartel de obra.` },
  ],
  cta: CTA,
  steps: [
    { icon: "form", title: "Completás el formulario", text: "Me contás de tu lote y de la casa que querés. Al final ves el precio de tu proyecto.", time: "2 minutos" },
    { icon: "video", title: "Videollamada conmigo", text: "Elegís día y hora. Repasamos tu caso, qué necesitás para construir y qué vas a pagar aparte.", time: callTime },
    { icon: "map", title: "Reviso tu lote", text: "Con la plancheta catastral o la escritura dibujo el lote en AutoCAD y verifico la nomenclatura y la partida (en Buenos Aires, en CartoArba), para que el plano no salga con errores.", time: "Antes de dibujar" },
    { icon: "screen", title: "Te mando el PDF y un video", text: "Grabo la pantalla y te explico cada parte. Vos me devolvés audios o marcas en el PDF.", time: "En cada entrega" },
    { icon: "revision", title: "Ajustamos", text: "Normalmente son 2 o 3 cambios de fondo y después detalles.", time: `${site.corrections} correcciones incluidas` },
    { icon: "stamp", title: "Barrio y municipio", text: "Con el proyecto completo presento en el barrio y después en el municipio, hasta el permiso y el cartel de obra.", time: t.municipio },
  ],
  needsTitle: "Qué necesito de vos para arrancar",
  needs: [
    "La plancheta catastral, la escritura o el papel de posesión del lote.",
    "Tus referencias: fotos, Pinterest, plantas o un croquis.",
    "El partido y la dirección del lote, y si es barrio cerrado.",
    "Cuántos m² o qué ambientes te imaginás.",
  ],
};

export const projects = {
  h2: "Proyectos *que hice*.",
  sub: "Renders y planos míos, con el estado real de cada uno.",
  /**
   * Fichas. Las imágenes NO se cargan acá: se suben a src/assets/img/ como proyecto-<key>-1.jpg,
   * proyecto-<key>-2.jpg… (renders o planos propios de ese proyecto) y aparecen solas. Sin imágenes, la
   * ficha va sola. Tocar una imagen la abre en grande y "Quiero algo así" abre el formulario.
   * state: "obra" = aprobado / en construcción (punto ladrillo) · "tramite" = en aprobación (punto hueco).
   * [CONFIRMAR] autorización para nombrar cada barrio. [PLACEHOLDER] renders pendientes (Drive).
   */
  items: [
    {
      key: "escobar",
      name: "Casa en Escobar",
      title: "Casa en dos plantas",
      place: "Escobar",
      m2: "255,67 m²",
      stage: "Proyecto completo",
      status: "Cartel de obra",
      state: "obra",
      note: "Mi primer proyecto completo, de cero hasta el cartel de obra. El que más orgulloso me tiene.",
    },
    {
      key: "santa-clara",
      name: "Casa en Santa Clara",
      title: "Casa en dos plantas",
      place: "Santa Clara al Sur, San Vicente",
      m2: "350 m²",
      stage: "Proyecto completo", // [CONFIRMAR] en Drive están el anteproyecto, el ejecutivo y el plano municipal
      status: "En aprobación", // [CONFIRMAR] barrio o municipio
      state: "tramite",
      note: "Dos plantas mirando al lago: doble altura, galería y pileta. Del render al plano municipal y permiso de obra.",
      /** Texto alternativo de las imágenes que no son renders (n = número de archivo). */
      alts: {
        12: "Planta baja de arquitectura de la casa en Santa Clara, dibujada por Hernán Rotela Báez",
        13: "Vista de frente de la casa en Santa Clara, con cotas y materiales",
        14: "Plano municipal de la casa en Santa Clara, con los datos del cliente y del lote tapados",
      },
    },
    {
      key: "san-sebastian",
      name: "Casa en San Sebastián",
      title: "Casa",
      place: "San Sebastián, Pilar",
      m2: "245 m²",
      stage: "Anteproyecto", // [CONFIRMAR] etapa contratada
      status: "En aprobación en el barrio",
      state: "tramite",
      note: "Casa en barrio cerrado. El anteproyecto está en aprobación en el barrio.",
    },
    {
      key: "sourdeaux",
      name: "Vivienda multifamiliar en Ingeniero Sourdeaux",
      title: "Vivienda multifamiliar",
      place: "Ing. Adolfo Sourdeaux, Malvinas Argentinas",
      m2: "176 m²",
      stage: "Proyecto completo", // [CONFIRMAR] etapa contratada
      status: "Aprobada, en construcción",
      state: "obra",
      note: "El cliente pensaba en pileta y quincho para alquilar. Le propuse 3 unidades funcionales para dividirlas.",
      alts: {
        9: "Plano municipal de la vivienda multifamiliar en Ingeniero Sourdeaux, con los datos del cliente y del lote tapados",
      },
    },
  ] as { key: string; name: string; title: string; place: string; m2: string; stage: string; status: string; state: "obra" | "tramite"; note?: string; alts?: Record<number, string> }[],
  /** Ficha de cada proyecto (debajo del carrusel). */
  fields: { place: "Ubicación", m2: "Superficie", stage: "Etapa", status: "Estado" },
  /** Proyectos todavía sin renders en la web: van como fichas chicas debajo, con este título. */
  moreTitle: "También proyecté",
  /** Al final del carrusel: la celda "Quiero cotizar algo así" (abre el formulario con data-cta="caso-<key>"). */
  stripCta: "Quiero cotizar algo así",
  stripCtaNote: "Un proyecto como este",
  /** Carrusel de imágenes de cada proyecto. */
  carousel: { prev: "Imagen anterior", next: "Imagen siguiente", label: "Imágenes de {nombre}" },
  /** Texto alternativo de las imágenes de cada ficha ({titulo}, {lugar}, {n}). */
  imageAlt: "{titulo} en {lugar}: imagen {n} del proyecto de Hernán Rotela Báez",
  /** Planos municipales aprobados (carátulas): src/assets/img/aprobado-1.jpg, aprobado-2.jpg… Sin imágenes no se muestra. */
  approved: {
    title: `${site.stats.approvedPlans} planos municipales aprobados`,
    text: "Carátulas reales de planos aprobados en municipios.",
    imageAlt: "Carátula de un plano municipal aprobado, firmado por Hernán Rotela Báez ({n})",
  },
  /** Caso de Sergio, contado sin nombre. [CONFIRMAR] autorización para nombrarlo. */
  story: {
    tag: "Un caso",
    title: "De pileta y quincho a tres unidades.",
    text: "Un cliente no sabía qué hacer con su lote: pensaba en pileta y quincho para alquilar. Le propuse una vivienda multifamiliar de 3 unidades funcionales, para dividirlas y disponer de cada una. Hoy está en construcción.",
  },
  cta: CTA,
};

export const testimonial = {
  /** Título para lectores de pantalla: a la vista, la franja es la cita (sin título repetido arriba). */
  h2: "Lo que dicen mis clientes",
  /**
   * Testimonios reales. [CONFIRMAR] autorización de Giselle para publicarlo con su nombre.
   * Fotos (se suben a src/assets/img/ y aparecen solas):
   *  - <key>.jpg            → foto de la persona (cuadrada). Sin foto, va la inicial.
   *  - testimonio-<key>.jpg → captura del chat o del audio de WhatsApp (se abre en grande).
   * mark: la parte del texto que va resaltada (tiene que estar escrita igual dentro de text).
   */
  items: [
    {
      key: "giselle",
      name: "Giselle",
      detail: "Casa de 255,67 m² en Escobar · de cero al cartel de obra",
      source: "Audio de WhatsApp",
      text: "Ahí los estuve mirando, Hernán, enseguida. El proyecto me encanta cómo quedó, la verdad súper contenta con el resultado. Te quería agradecer la atención, súper bien, me tuviste paciencia, respondiste todas mis dudas, súper contenta con el trabajo y quería agradecerte ya que llegamos hasta el final del proyecto.",
      mark: "me tuviste paciencia, respondiste todas mis dudas",
      /** Fragmento corto para la celda grande (palabras textuales del audio; […] = se saltea una parte). */
      quote: "El proyecto me encanta cómo quedó […] me tuviste paciencia, respondiste todas mis dudas.",
      /** Audio original de WhatsApp: se sube a public/ con este nombre y aparece el botón para escucharlo. [COMPLETAR] */
      audio: "/audio/giselle.mp3",
      /** Franco pidió publicarlo. [CONFIRMAR] autorización de Giselle. */
      publish: true,
    },
    // [PLACEHOLDER] más testimonios reales: con publish: false no se muestran.
    { key: "pendiente", name: "[PLACEHOLDER]", detail: "", source: "", text: "Testimonio real pendiente.", mark: "", quote: "", audio: "", publish: false },
  ],
  /**
   * Videos testimonio (en el Drive de Hernán, carpeta Testimonios). Aparecen solos dentro de la franja cuando
   * el archivo está en public/video/ (comprimido: ver public/video/LEEME.txt); el póster es opcional.
   * [CONFIRMAR] autorización de cada cliente para publicar su video.
   */
  videosTitle: "Mirá lo que cuentan",
  videos: [
    { key: "jeremy", name: "Jeremy", detail: "Casa en Santa Clara", src: "/video/testimonio-jeremy.mp4", poster: "/video/testimonio-jeremy.jpg" },
    { key: "sergio", name: "Sergio", detail: "Vivienda multifamiliar en Ing. Sourdeaux", src: "/video/testimonio-sergio.mp4", poster: "/video/testimonio-sergio.jpg" },
    { key: "lucas", name: "Lucas", detail: "Su casa", src: "/video/testimonio-lucas.mp4", poster: "/video/testimonio-lucas.jpg" }, // [CONFIRMAR] qué proyecto es
    { key: "giselle", name: "Giselle", detail: "Casa en Escobar", src: "/video/testimonio-giselle.mp4", poster: "/video/testimonio-giselle.jpg" },
  ],
  videoLabel: "Video de {nombre} contando su experiencia con Hernán",
  videosPending: "Videos testimonio [PLACEHOLDER]: subir public/video/testimonio-jeremy.mp4, -sergio, -lucas, -giselle (ver public/video/LEEME.txt)",
  audioPending: "Audio de WhatsApp [PLACEHOLDER]: subir el archivo a public/audio/giselle.mp3",
  audioPlay: "Escuchar el audio",
  audioPause: "Pausar el audio",
  audioLabel: "Escuchar el audio",
  captureAlt: "Captura del mensaje de {nombre} a Hernán por WhatsApp",
  photoAlt: "{nombre}, clienta de Hernán Rotela Báez",
  cta: CTA,
};

export const about = {
  h2: "Le pasaba ladrillos a mi papá. Hoy *firmo el plano*.",
  /** Bajada: el diferencial nº 1 en una línea. */
  edge: "Diseño cada casa sabiendo cómo se construye, porque cada rubro lo hice con mis manos.",
  /** Historia en hitos (brief, primera persona). Corto: una o dos oraciones por hito. */
  timeline: [
    { when: "A los 6 años", title: "Una carpa en el lote", text: "Llegamos de Paraguay a Buenos Aires. Vivíamos en una carpa mientras mi papá, albañil toda la vida, levantaba la casita. Una noche pateé la vela que la iluminaba y la prendí fuego." },
    { when: "De chico", title: "Ladrillos antes que recreos", text: "Nadie me pidió ayuda: empecé pasándole material. Faltaba a la escuela para ir a la obra y, cuando vio que ya era útil, me empezó a pagar." },
    { when: "De grande", title: "Obra de día, estudio de noche", text: "Volvía de la obra y estudiaba hasta la madrugada. Pasé por una oficina técnica y aprendí electricidad, durlock, a ser capataz: la mayoría de los oficios." },
    { when: `Desde ${site.stats.projectsSince}`, title: "Solo proyectos", text: "Dejé la obra para dedicarme a proyectar y construir los proyectos de mis clientes. Hoy lo hago con mi equipo." },
  ],
  quote: site.motto,
  /** Versión corta de la historia (celda de 3 columnas, primera persona). */
  story: [
    "Llegamos de Paraguay cuando yo tenía 6 años. Vivíamos en una carpa mientras mi papá, albañil toda la vida, levantaba la casita.",
    "Empecé pasándole ladrillos. Aprendí electricidad, durlock, a ser capataz: volvía de la obra y estudiaba hasta la madrugada.",
    `Desde ${site.stats.projectsSince} me dedico solo a proyectar, hoy con ${site.team}. Diseñamos cada casa sabiendo cómo se construye.`,
  ],
  photoPending: "Foto de Hernán [PLACEHOLDER]: src/assets/img/hernan.jpg (vertical 4:5)",
  counters: [
    { value: site.stats.yearsOnSite, prefix: "+", suffix: "", label: "años en obra" },
    { value: site.stats.yearsProjects, prefix: "+", suffix: "", label: "años haciendo proyectos" },
    { value: site.stats.m2Approved, prefix: "+", suffix: " m²", label: "de casas aprobadas" },
  ] as { value: number; prefix?: string; suffix: string; label: string }[],
  /** Equipo (Hernán, audio del 2026-11-30). */
  team: `Hoy somos ${site.team}, más profesionales externos (agrimensores, calculistas). Las consultas las atiendo yo.`,
  /** Foto de Hernán con los planos de fondo: src/assets/img/hernan.(jpg|png|webp). Sin foto va la frase sola. [PLACEHOLDER] */
  photo: "hernan",
  photoAlt: "Hernán Rotela Báez en su oficina, con planos colgados atrás",
  photoTag: `${site.person} · ${site.brand}`,
  cta: CTA,
};

/** [FUERA DE LA HOME desde v2.1: Franco pidió sacar "Lo que pagás". Los costos aparte se cuentan en la videollamada y en las preguntas.] */
export const costs = {
  label: "Lo que pagás aparte",
  h2: "¿Hay que pagar *algo más*?",
  /** La respuesta, grande: es el miedo nº 1 del cliente, que se vea. */
  answer: "Sí, si el proyecto lleva plano municipal: los gastos del colegio y los derechos municipales van aparte de mis honorarios.",
  answerDetail: "Varían según el municipio. Te digo cuáles te tocan y cuánto son antes de arrancar, no después. Con 1 o 2 etapas pagás solo mis honorarios.",
  extraList: ["Gastos del colegio profesional", "Timbrado del contrato", "Derechos de construcción del municipio"],
  note: "Lo vemos con tu municipio en la videollamada, antes de firmar.",
  sub: "Mis honorarios se pagan por etapa. Con el proyecto completo (con plano municipal) se suman gastos que no son míos: los cobran el colegio y el municipio.",
  feesTag: "Mis honorarios",
  plansTitle: "Se pagan por etapa, contra entrega",
  plans: [
    { title: "Proyecto completo", key: "completo" },
    { title: "Anteproyecto + ejecutivo", key: "anteproyectoEjecutivo" },
    { title: "Solo anteproyecto", key: "anteproyecto" },
  ] as { title: string; key: keyof typeof site.paymentPlans }[],
  feesNote: "El precio de tus planos lo ves en pantalla al completar el formulario.",
  feesPlan: "completo" as keyof typeof site.paymentPlans,
  extraTag: "Aparte",
  extraTitle: "Solo con plano municipal",
  extraNote: "El monto y el orden de pago cambian según cada municipio. Te explico cuáles son y cómo se calculan en el tuyo antes de arrancar. Con 1 o 2 etapas pagás solo mis honorarios.",
  paymentsTitle: "Medios de pago",
  contractTitle: "Contrato",
  contract: ["Proyecto completo: contrato del colegio + contrato privado con el detalle.", "1 o 2 etapas: contrato privado."],
  cta: "Ver el precio de mi proyecto",
};

export const fit = {
  h2: "Atiendo cada proyecto yo. *Por eso elijo cuáles tomo.*",
  yesTitle: "Te va a servir si…",
  yes: [
    "Vas a construir tu casa en un barrio cerrado o en un lote urbano, y el lote es tuyo (o lo estás por comprar).",
    "Lo charlaron en familia y tienen referencias de lo que quieren.",
    "Querés el proyecto completo, con alguien que firme y responda por él.",
    "Sabés que un proyecto bien hecho vale lo que cuesta.",
  ],
  noTitle: "No soy tu opción si…",
  no: [
    "Buscás solo un plano para dárselo al albañil.",
    "Querés pagar el proyecto en 6 o 12 cuotas.",
    "Querés exprimir cada m² para vender.",
    "Necesitás regularizar o medir algo ya construido.",
  ],
  note: "Si es para vos, en 2 minutos ves el precio de tus planos.",
  cta: CTA,
};

/** "¿Tu caso es otro?": dos tarjetas (todavía sin lote / lote lejos). */
/** [FUERA DE LA HOME desde v2.0: la carátula no tiene esta sección. El copy queda por si vuelve.] */
export const cases = {
  label: "Otros casos",
  h2: "¿Tu caso es otro? *También tiene respuesta.*",
};

/** [FUERA DE LA HOME desde v2.0: la carátula no tiene esta sección. El copy queda por si vuelve.] */
export const beforeLot = {
  label: "¿Todavía no tenés el lote?",
  h2: "Elegí el lote *pensando en la casa*.",
  sub: "Si lo vas a comprar en los próximos meses, este es el momento de mirar lo que después te puede frenar el plano.",
  checks: [
    "El reglamento del barrio: retiros, alturas y qué se puede construir.",
    "Que las medidas y la nomenclatura del lote coincidan con la escritura.",
    "Cuántos m² te deja construir el municipio en ese lote.",
    "La orientación: dónde da el sol y hacia dónde abre la casa.",
  ],
  text: "En TikTok explico todo esto con casos reales. Seguime y, cuando tengas el lote, lo vemos juntos.",
  ctaSocial: "Ver mis videos en TikTok",
  cta: "Igual quiero ver cuánto saldría",
};

export const remote = {
  /** Un solo título (antes eran tres: "Planos a distancia" + "Todo el país y el exterior" + la pregunta). */
  h2: "¿Construís en otra provincia o fuera del país?",
  text: "Te hago el anteproyecto y el proyecto ejecutivo a distancia: trabajamos por videollamada y WhatsApp, y te entrego el diseño en PDF, renders y DWG, y los planos para que lo construya y lo presente un profesional de tu zona.",
  proof: "Ya tuve clientes que me contrataron y me pagaron desde el exterior.",
  note: `El plano municipal y la dirección de obra los hago hasta ${site.radiusKm} km de ${site.base.locality}.`,
  /** Rótulos del esquema del radio. */
  map: {
    inside: "Plano municipal y dirección de obra",
    outside: "Anteproyecto y ejecutivo, a distancia",
    radius: `${site.radiusKm} km`,
    base: site.base.locality,
    alt: `Esquema: dentro de los ${site.radiusKm} km de ${site.base.locality}, plano municipal y dirección de obra; más lejos, anteproyecto y proyecto ejecutivo a distancia`,
  },
  cta: "Cotizar a distancia",
};

/** El cierre (grafito con el degradé ladrillo, después de las preguntas): vuelve a vender la videollamada. */
/** El cierre: la última celda de la página (no hay pie). Vuelve a vender la videollamada y a cotizar. */
export const closing = {
  h2: "Antes de poner un ladrillo, *hablemos de tu casa*.",
  lead: `En ${callTime} de videollamada con Hernán te llevás:`,
  /** Lo mismo que la sección de la videollamada (call.items): el precio de construirla incluido. */
  items: call.items.map((i) => i.title),
  cta: CTA,
  note: `2 minutos para cotizar · ${callTime}${site.call.free ? " sin costo" : ""} con Hernán`,
  /** La pide la ley de datos personales (el formulario junta datos): va en chico, sin pie. */
  privacy: "Política de privacidad",
};

const plan = (k: keyof typeof site.paymentPlans) => site.paymentPlans[k].map((p) => `${p.pct} % ${p.when}`).join(", ");

export const faq = {
  h2: "Lo que me preguntan *antes de contratar*",
  note: "¿Te quedó otra duda? Me la hacés en la videollamada.",
  cta: CTA,
  items: [
    {
      q: "¿Qué necesito para poder construir?",
      a: "Un proyecto aprobado. En barrio cerrado, primero lo aprueba el barrio (con el anteproyecto) y después el municipio, que da el permiso de obra. Para arrancar el proyecto necesito la plancheta catastral o la escritura del lote, tus referencias y saber qué casa querés.",
    },
    {
      q: "¿Cuánto tarda el proyecto?",
      a: `El anteproyecto, ${t.anteproyecto}. El proyecto ejecutivo, ${t.ejecutivo}. La aprobación municipal tarda ${t.municipio} y no depende de mí: no te prometo plazos que no controlo.`,
    },
    {
      q: "¿Tengo que pagar algo más aparte de tus honorarios?",
      a: `Solo con el proyecto completo con plano municipal: ${site.extraCosts.map((c) => c.charAt(0).toLowerCase() + c.slice(1)).join(", ")}. El monto cambia según el municipio y te explico cuáles son antes de firmar. Con 1 o 2 etapas, pagás solo mis honorarios.`,
    },
    {
      q: "¿Vos también construís?",
      a: `Sí, en barrios cerrados o proyectos importantes, dentro de los ${site.radiusKm} km de ${site.base.locality}. También hago la dirección de obra, para que se construya lo que se aprobó.`,
    },
    {
      q: "¿Qué firmás?",
      a: "Firmo el proyecto, presento el plano municipal y, si me contratás, la dirección de obra. Cuando el proyecto lo necesita, trabajo con agrimensores y calculistas.", // [CONFIRMAR] qué no firma
    },
    {
      q: "¿Por qué no le pido el plano al albañil o a alguien que cobra menos?",
      a: "Porque el profesional que firma responde civil, penal y comercialmente por ese plano. El que cobra menos, si algo sale mal, a lo sumo no lo llamás más. Y un plano que no coincide con lo construido te lo frena el municipio.",
    },
    {
      q: "Ya tengo el diseño en la cabeza. ¿Me lo firmás y listo?",
      a: "Los honorarios son los mismos. Todos podemos tener un diseño en la cabeza, y ahí se queda si no contratás a un profesional que lo lleve a un plano que se pueda aprobar y construir.",
    },
    {
      q: "¿El proyecto incluye la estructura?",
      a: "El proyecto ejecutivo incluye el plano de estructura: fundaciones, vigas y losas. Cuando hace falta, trabajo con calculistas.",
    },
    {
      q: "¿Cuántas correcciones incluye?",
      a: `El anteproyecto incluye ${site.corrections} instancias de correcciones completas. Normalmente son 2 o 3 cambios de fondo y después detalles.`,
    },
    {
      q: "¿Cómo se paga?",
      a: `Por etapas. Proyecto completo: ${plan("completo")}. Anteproyecto + ejecutivo: ${plan("anteproyectoEjecutivo")}. Solo anteproyecto: ${plan("anteproyecto")}. Medios: ${site.payments.join(", ").toLowerCase()}.`,
    },
    {
      q: "¿Qué pasa si freno el proyecto a mitad de camino?",
      a: "Lo entregado o lo que está en ejecución no se devuelve. Por eso se paga por etapa: entre una y otra podés frenar cuando quieras.",
    },
    {
      q: "¿Cómo sé que es confiable si no te conozco?",
      a: "Me ves en TikTok explicando cómo se hace bien. Antes de contratar te muestro un video recorriendo el AutoCAD de un proyecto parecido, los PDF y planos aprobados reales. Y hablás conmigo, no con un vendedor.",
    },
    {
      q: "¿Hacés proyectos fuera de Buenos Aires o del país?",
      a: `Sí: el anteproyecto y el proyecto ejecutivo los hago a distancia, para todo el país y el exterior. El plano municipal y la dirección de obra, hasta ${site.radiusKm} km de ${site.base.locality}.`,
    },
  ],
};

export const form = {
  /** Título del formulario (también arriba de cada pregunta en el pop-up). */
  h2: "Cotizá tu proyecto",
  /** Debajo del título mientras responde (en la primera pantalla no va: ya lo dice intro.text). */
  sub: "Al final ves el precio de tus planos.",
  /**
   * Primera pantalla: título (= h2), lead, texto y "Empezar". En text, *…*: el primero en negrita, el
   * segundo en ladrillo.
   */
  intro: {
    lead: "Respondé unas preguntas rápidas.",
    text: "Te toma *2 minutos* y al final ves *el precio de tus planos*.",
    start: "Empezar",
    tag: "USD ?",
  },
  /**
   * Después de dejar los datos (el lead ya se envió y ya se midió): "Calculando…" y el precio según los m² y
   * las etapas (form-steps.ts → quoteFor, valores en site.ts → pricing). {m2} = "150 a 200 m²",
   * {etapas} = "anteproyecto y proyecto ejecutivo". La línea `extras` va siempre, debajo del precio.
   */
  quote: {
    loading: "Calculando el precio de tus planos…",
    label: "Precio de tus planos",
    /** Antes del monto en los rangos de los bordes: "hasta USD 6.000" (menos de 150 m²) · "desde USD 11.500" (más de 300 m²). */
    upTo: "hasta",
    from: "desde",
    meta: "Para {m2} · {etapas}. Tarifa estándar.",
    extras: "No incluye los gastos del colegio ni los derechos de construcción del municipio: dependen de cada municipio.",
    noLandTitle: "Cuando tengas el lote, agendá tu videollamada con Hernán.",
    noLandText: "Ahí te da el precio exacto y te dice qué necesitás para construir en ese lote. Mientras tanto, en TikTok explica qué mirar antes de comprarlo.",
  },
  /** Agenda (debajo del precio, solo con lote). */
  agenda: {
    title: "Para saber el precio exacto, agendá tu videollamada con Hernán",
    /** Junto a la foto: datos en una línea separados por " · " (site.ts). */
    hostStats: [`+${site.stats.yearsOnSite} años en obra`, `${site.social.tiktok.followers} en TikTok`],
    hostName: `${site.person} · ${site.brand}`,
    /** Foto de perfil de Hernán (copia chica de src/assets/img/hernan-avatar.jpg, 192 px). */
    avatar: "/img/hernan-avatar.jpg",
    avatarAlt: `${site.person}`,
    /** Solo para lectores de pantalla (a la vista, la lista va directo debajo del título). */
    lead: "En la videollamada Hernán te da:",
    takeaways: ["El precio exacto de tu proyecto", "Qué necesitás para construir", "El paso a paso", "Los costos aparte", "Cuánto te sale construirla"],
    /** Si en "¿Quién decide?" eligió pareja o familia. */
    partner: { "Con mi pareja": "Si deciden en pareja, conéctense los dos.", "Con mi familia": "Si deciden en familia, conéctense juntos." } as Record<string, string>,
  },
  back: "Atrás",
  next: "Siguiente",
  close: "Cerrar formulario",
  /** Avisos que se ven sin JS (todas las preguntas juntas). */
  noJs: {
    partido: "Solo si el lote está en la provincia de Buenos Aires",
    direccion: `Solo si el lote está a menos de ${site.radiusKm} km de ${site.base.locality} (CABA y GBA)`,
    completo: `El proyecto completo con plano municipal, solo hasta ${site.radiusKm} km de ${site.base.locality}`,
  },
  fields: {
    name: "Nombre",
    email: "Email",
    emailPlaceholder: "nombre@gmail.com",
    phone: "WhatsApp",
    phonePlaceholder: "Ej. 11 2345-6789",
    /** Ejemplo según el país elegido. Si el país no está, va phonePlaceholder. */
    phonePlaceholderBy: { "54": "Ej. 11 2345-6789", "595": "Ej. 981 123456", "598": "Ej. 94 123 456", "56": "Ej. 9 6123 4567", "34": "Ej. 612 34 56 78", "1": "Ej. (213) 803-2273", otro: "Ej. +44 7911 123456" } as Record<string, string>,
    countryCode: "Código de país",
    honeypot: "No completes este campo",
  },
  contactLead: "Dejá tus datos y te mostramos el precio de tus planos.",
  submit: "Ver el precio de mis planos",
  /** Debajo del botón (texto chico). Va a GHL como consentimiento_whatsapp=true con fecha y hora de Argentina. */
  consent: "Al enviar, aceptás que te contactemos por WhatsApp.",
  /** Antes de enviar se confirma el WhatsApp, con el número grande. text = con lote · textNoLand = sin lote. */
  confirm: {
    title: "¿Este es tu WhatsApp?",
    text: "Ahí te llega la confirmación y el link de la videollamada.",
    textNoLand: "Ahí te escribimos sobre tu proyecto.",
    yes: "Sí, es correcto",
    fix: "Corregir",
  },
  stepOf: (n: number, total: number) => `Paso ${n} de ${total}`,
  lastStep: "Último paso",
  /** Si intenta cerrar el formulario en "Tus datos" (X, tocar afuera, Escape o "atrás"). */
  leave: {
    title: "Te falta solo un paso para ver el precio de tus planos",
    stay: "Completar",
    go: "Salir igual",
  },
  errors: {
    choice: "Elegí una opción para seguir.",
    select: "Elegí una opción de la lista para seguir.",
    name: "Escribí tu nombre (al menos 2 letras) para saber cómo llamarte.",
    /** El nombre tiene 7 o más dígitos (si es un WhatsApp válido y ese campo está vacío, pasa solo). */
    nameIsPhone: "Parece que escribiste tu número acá. Poné tu nombre: el WhatsApp va en el campo de abajo.",
    nameDigits: "Escribí solo tu nombre, sin números.",
    email: "Revisá tu email, parece que le falta algo (ej. nombre@gmail.com).",
    phone: "Revisá tu WhatsApp: no tiene los dígitos de ese país (ej. 11 2345-6789 en Argentina).",
    phoneIntl: "Escribí tu WhatsApp con el código de tu país (ej. +44 7911 123456).",
    /** Tiene los dígitos justos pero ese número no existe en ese país (libphonenumber). */
    phoneInvalid: "Revisá tu WhatsApp: ese número no existe con +{cc}. Fijate dígito por dígito.",
    /** Número incompleto o de más ({cc} código, {want} dígitos que lleva, {have} los que escribió). */
    phoneShort: "Faltan dígitos: un WhatsApp con +{cc} tiene {want} y escribiste {have}.",
    phoneLong: "Sobran dígitos: un WhatsApp con +{cc} tiene {want} y escribiste {have}.",
    /** Argentina: la característica + el número son 10 dígitos (el 9, el 0 y el 15 se acomodan solos). */
    phoneShortAR: "Faltan dígitos: con la característica son 10 (ej. 11 2345-6789) y escribiste {have}.",
    phoneLongAR: "Sobran dígitos: con la característica son 10 (ej. 11 2345-6789), sin el 0 ni el 15.",
  },
  /**
   * Pantalla final. {nombre} = lo que escribió en Nombre.
   * Agenda propia con los horarios libres de Hernán (ghl-booking) en la hora local de la persona; si no carga,
   * el calendario de GHL (site.ts → ghlCalendarUrl) y el WhatsApp (noWa, solo si hay número).
   */
  success: {
    waMessage: "Hola Hernán, soy {nombre}. Completé el formulario y quiero agendar la videollamada.",
    noWa: "¿No te carga el calendario? Escribile a Hernán por WhatsApp al",
    /** Sin calendario ni WhatsApp configurados (modo prueba antes de crear GHL). */
    noCalendar: "Hernán te escribe por WhatsApp para coordinar el día de la videollamada.",
    /** Sin agenda y con WhatsApp: botón + cuenta regresiva ({s} = segundos que faltan) y se abre solo. */
    waLead: "Escribile a Hernán por WhatsApp para coordinar el día de la videollamada.",
    waButton: "Escribirle a Hernán por WhatsApp",
    waCountdown: "Te llevamos a su WhatsApp en {s} s…",
    waCountdownDone: "Abriendo WhatsApp…",
    calendarFrame: "Calendario para agendar tu videollamada con Hernán",
    calendarTz: "Horarios en tu hora local ({zona}).",
    calendarLoading: "Buscando horarios disponibles…",
    calendarDays: "1. Elegí el día",
    calendarSlots: "2. Elegí la hora para {cuando}",
    dayToday: "Hoy",
    dayTomorrow: "Mañana",
    dayNone: "Sin horarios",
    dayNoneLabel: "{fecha}: sin horarios disponibles",
    todayWord: "hoy",
    tomorrowWord: "mañana",
    otherDay: "el {fecha}",
    calendarPick: "Elegí un horario",
    calendarConfirm: "Confirmar: {fecha}",
    calendarBooking: "Agendando…",
    calendarTaken: "Ese horario se acaba de ocupar. Elegí otro, por favor.",
    calendarError: "",
  },
  /**
   * Descarte (P1 = "Regularizar o medir algo ya construido"): no se guarda nada, solo el evento anónimo
   * FormDisqualified { reason: "regularizacion" }. Mensaje amable + WhatsApp (si hay número) + redes. Sin agenda.
   */
  exit: {
    regularizacion: {
      title: "Eso no lo está tomando por ahora.",
      text: "Hoy Hernán se dedica a proyectar casas nuevas, así que no está haciendo regularizaciones ni mediciones de algo ya construido. Si igual querés contarle tu caso, escribile por WhatsApp.",
      waButton: "Escribirle por WhatsApp",
      waMessage: "Hola Hernán, quería consultarte por un caso de algo ya construido.",
    },
    networksTitle: "Mientras tanto, en redes:",
    /** Por si tocó la opción sin querer: vuelve a la primera pregunta. */
    back: "Me equivoqué de opción",
    networks: ["tiktok", "instagram", "facebook", "youtube"] as const,
  },
  /** Sugerencia de email (gmail.con → gmail.com). No bloquea el envío. */
  emailSuggest: "¿Quisiste decir {email}?",
};

/**
 * Página "Llamada agendada" (/llamada-agendada): adonde lleva el formulario después de agendar.
 * El nombre se guarda en la pestaña al agendar (nunca en la URL).
 */
export const booked = {
  metaTitle: `Tu videollamada está casi agendada | ${site.brandFull}`,
  metaDescription: `Mirá el video de ${site.person} antes de tu videollamada.`,
  alert: "Alerta",
  alertDetail: "Falta un paso",
  title: "Tu videollamada está",
  titleMark: "casi agendada",
  lead: "Solo falta un paso:",
  leadMark: "mirá este video",
  when: "Tu videollamada con Hernán: {fecha} ({zona}).",
  play: "Ver el video con sonido",
  videoLabel: `Video de ${site.person} antes de tu videollamada`,
  videoPending: "Video de Hernán [PLACEHOLDER]",
  button: "Hablar con Hernán",
  waMessage: "Hola Hernán, ya agendé mi videollamada y vi tu video.",
  waMessageNamed: "Hola Hernán, soy {nombre}, ya agendé mi videollamada y vi tu video.",
  back: "Volver al inicio",
};

/** Lightbox (imágenes en grande). */
export const lightbox = {
  open: "Ver en grande",
  close: "Cerrar imagen",
  prev: "Imagen anterior",
  next: "Imagen siguiente",
  cta: "Quiero algo así",
  hint: "Pellizcá para acercar",
};

export const cookies = {
  text: "Usamos cookies solo para medir anuncios.",
  accept: "Aceptar",
  reject: "Rechazar",
  more: "Más info",
};

export const footer = {
  dataTitle: "Datos",
  socialTitle: "Seguime",
  followers: "seguidores",
  privacy: "Política de privacidad",
  rights: "Todos los derechos reservados.",
  base: `${site.base.locality}, ${site.base.partido} · ${site.base.region}`,
};

/** Blog (índice y artículos). Los borradores (draft: true) no se publican. */
export const blog = {
  title: `Guías para construir tu casa | ${site.brandFull}`,
  description: "Qué necesitás para construir, cuánto tarda el proyecto, qué pagás aparte y qué mirar antes de comprar el lote. Por Hernán Rotela Báez (HABITAR).",
  label: "Blog",
  h1: "Guías para construir tu casa",
  empty: "Muy pronto publico las primeras guías.",
  draft: "Borrador · no se publica",
  by: `${site.person} · ${site.brand}`,
  cta: "Cotizá tu proyecto",
};

/** Página de política de privacidad (Ley 25.326). Los datos del responsable van en site.ts / [COMPLETAR]. */
export const privacy = {
  title: `Política de privacidad | ${site.brandFull}`,
  description: `Cómo se tratan los datos personales que dejás en la web de ${site.brandFull} (Ley 25.326 de Protección de los Datos Personales).`,
  h1: "Política de privacidad",
  back: "Volver al inicio",
};
