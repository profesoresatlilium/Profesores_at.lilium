/* ============================================================
   CONTENIDO.JS
   ------------------------------------------------------------
   Este es el ÚNICO archivo que necesitan editar para cambiar
   textos, precios, horarios, profesores y datos de contacto.
   No toquen los archivos .html a menos que quieran cambiar la
   ESTRUCTURA de la página (eso sí requiere editar HTML/CSS).

   Cómo se usa: cada página (index.html, horarios.html,
   profesores.html) carga este archivo y luego "render.js",
   que toma estos datos y los dibuja automáticamente en la
   página. Guarden el archivo y refresquen el navegador para
   ver los cambios.

   FOTOS: cada página tiene un campo "fotoHero" (foto de portada).
   Las fotos de los profesores van en el campo "foto" de cada uno.
   ============================================================ */

window.CONTENIDO = {

  // ------------------------------------------------------------
  // DATOS GENERALES DEL SITIO (aparecen en el header y footer
  // de TODAS las páginas)
  // ------------------------------------------------------------
  sitio: {
    nombre: "Profesores_at.lilium",
    tagline: "Profesores de inglés · PUCV",
    anioCopyright: "2026",
    ctaNavTexto: "Contacto", // botón del menú superior (lleva a la sección de contacto)
    // Foto de fondo de la banda morada del final de las páginas (vacío "" = solo color lavanda).
    fotoBanda: "fotos/lilium.jpg",

    // Datos de contacto (se usan en la página de Profesores)
    correo: "contacto@profesoreslilium.cl",
    instagramTexto: "@profesores_at.lilium",
    instagramUrl: "https://instagram.com/profesores_at.lilium",
    // WhatsApp: en whatsappUrl el número va con código de país y sin "+" ni espacios
    // (Chile: 569 + 8 dígitos). Ej.: "https://wa.me/56912345678"
    whatsappTexto: "+56 9 XXXX XXXX",
    whatsappUrl: "https://wa.me/569XXXXXXXX",
  },

  // ------------------------------------------------------------
  // MENÚ DE NAVEGACIÓN (se genera solo en las 3 páginas;
  // si agregan una página nueva, solo agreguen una línea acá)
  // ------------------------------------------------------------
  navegacion: [
    { texto: "Inicio", href: "index.html" },
    { texto: "Horarios y precios", href: "horarios.html" },
    { texto: "Profesores", href: "profesores.html" },
    { texto: "Docentes", href: "docentes.html" },
  ],

  // ------------------------------------------------------------
  // PÁGINA DE INICIO (index.html)
  // ------------------------------------------------------------
  inicio: {
    // Foto de fondo de la portada, ej. "fotos/portada.jpg" (suban la foto a una carpeta "fotos" del repositorio).
    // Si queda vacío ("") se muestra un fondo lavanda con el lirio.
    fotoHero: "fotos/bosque.jpg",

    // heroTituloHtml puede llevar la etiqueta <span class="correccion">...</span>
    // para subrayar una palabra en rojo, como en el resto del sitio.
    heroTituloHtml: 'Enseñamos inglés y lo <span class="correccion">corregimos</span> con cariño.',
    heroLead: "Somos una organización de profesores de inglés dedicada a las clases particulares: acompañamos a cada estudiante paso a paso, con seguimiento real y correcciones que suman, no que intimidan.",

    // Sección "Cómo funciona": agreguen o quiten bloques { ... } para cambiar los pasos.
    pasosTitulo: "Cómo funciona",
    pasos: [
      { titulo: "Escríbenos", texto: "Contáctanos por Instagram o correo y cuéntanos tu nivel y qué quieres lograr." },
      { titulo: "Agendamos", texto: "Elegimos juntos el profesor, el horario y el pack de horas que mejor te acomode." },
      { titulo: "Empiezas a aprender", texto: "Parte con un diagnóstico inicial y un plan de clases pensado para tu avance." },
    ],

    quienesSomosTitulo: "Una organización pensada para las clases particulares",
    quienesSomosParrafo1: "Somos Profesores_at.lilium: un grupo de estudiantes de pregrado de la Pontificia Universidad Católica de Valparaíso (PUCV) que decidimos unir nuestra formación como futuros profesores de inglés para ofrecer clases particulares con un estándar en común: cercanía, constancia y resultados medibles.",
    quienesSomosParrafo2: "Cada profesor de la organización mantiene su propio estilo, pero comparte la misma forma de trabajar: diagnóstico inicial, plan de clases y revisión periódica del avance.",
    historiaTexto: "[Espacio para la historia de la organización: cuándo y por qué nació, quiénes la fundaron, cómo fue creciendo el número de profesores y estudiantes, y algún hito importante hasta hoy.]",

    mision: {
      titulo: "Enseñar inglés que se usa de verdad",
      texto: "[Describe aquí la misión de la organización: qué problema resuelven, a quién ayudan y de qué forma concreta lo hacen a través de las clases particulares.]",
    },
    vision: {
      titulo: "Ser la referencia en clases particulares de inglés",
      texto: "[Describe aquí la visión: dónde quieren estar en algunos años, cuántos profesores y estudiantes esperan sumar, y qué los va a distinguir.]",
    },

    ctaTitulo: "¿Listo para agendar tu primera clase?",
    ctaTexto: "Revisa los horarios disponibles y los packs de clases, o conoce a los profesores antes de decidir.",
  },

  // ------------------------------------------------------------
  // PÁGINA DE HORARIOS Y PRECIOS (horarios.html)
  // ------------------------------------------------------------
  horarios: {
    // Foto de fondo de la portada, ej. "fotos/portada.jpg" (suban la foto a una carpeta "fotos" del repositorio).
    // Si queda vacío ("") se muestra un fondo lavanda con el lirio.
    fotoHero: "fotos/bosque2.jpg",

    heroTituloHtml: 'Horarios disponibles y <span class="correccion">packs</span> de clases',
    heroLead: "Elige el horario que más te acomode y el pack de clases que se ajuste a tu ritmo de aprendizaje.",

    horarioIntroTitulo: "Horarios de clases",
    horarioIntroTexto: "Los cupos se confirman por profesor. Escríbenos para revisar disponibilidad exacta según el profesor elegido.",
    horarioNota: "Horario general de atención; los cupos varían según el profesor.",

    // Para agregar/quitar un día, solo agreguen o borren un bloque { ... } de esta lista.
    dias: [
      { dia: "Lunes",     horario: "8:15 – 21:00" },
      { dia: "Martes",    horario: "8:15 – 21:00" },
      { dia: "Miércoles", horario: "8:15 – 21:00" },
      { dia: "Jueves",    horario: "8:15 – 21:00" },
      { dia: "Viernes",   horario: "8:15 – 21:00" },
      { dia: "Sábado",    horario: "8:15 – 21:00" },
      { dia: "Domingo",   horario: "8:15 – 21:00" },
    ],

    precioIntroTitulo: "Precios",
    precioIntroTexto: "Los valores son por estudiante. Los packs se miden en horas: 1 hora equivale a 1 clase.",

    // Para agregar/quitar un pack, solo agreguen o borren un bloque { ... } de esta lista.
    // "destacado: true" le pone el borde rosa (úsenlo en el pack que más quieran recomendar).
    packs: [
      { etiqueta: "Clases particulares", nombre: "1 hora",  precio: "10.000", descripcion: "Ideal para probar la metodología o reforzar un tema puntual." },
      { etiqueta: "Pack de clases 1", nombre: "8 horas", precio: "60.000", descripcion: "El pack con más horas y el mejor valor por hora.", destacado: true },
      { etiqueta: "Pack de clases 2", nombre: "6 horas", precio: "50.000", descripcion: "Frecuencia semanal con seguimiento constante." },
      { etiqueta: "Pack de clases 3", nombre: "5 horas", precio: "44.000", descripcion: "Buen equilibrio entre constancia y flexibilidad." },
      { etiqueta: "Pack de clases 4", nombre: "4 horas", precio: "37.000", descripcion: "Para reforzar puntos específicos en poco tiempo." },
    ],
    // Nota que aparece bajo los packs, para quienes quieran más horas de las que ofrecen los packs.
    packsNota: "¿Necesitas más horas de clases? Escríbenos — el precio se revisa según el caso.",

    // Preguntas frecuentes (sección al final de "Horarios y precios").
    // Para agregar o quitar una pregunta, copien o borren un bloque { ... }.
    // Si borran todas, la sección se oculta sola.
    faqTitulo: "Preguntas frecuentes",
    faqTexto: "Sobre la modalidad, los niveles y cómo son nuestras clases.",
    faq: [
      { pregunta: "¿Las clases son online o presenciales?", respuesta: "Principalmente online. La modalidad depende de lo que necesite cada persona, así que si buscas otra opción, escríbenos y lo conversamos." },
      { pregunta: "¿Cómo son las clases online?", respuesta: "Se realizan por Google Meet, así que solo necesitas un dispositivo con conexión a internet." },
      { pregunta: "¿Para qué edades son las clases?", respuesta: "Para cualquier edad: niños, jóvenes y adultos." },
      { pregunta: "¿Qué niveles de inglés enseñan?", respuesta: "Desde el nivel A1 hasta el C1, según el Marco Común Europeo de Referencia." },
      { pregunta: "¿Preparan exámenes de inglés?", respuesta: "Sí, si lo necesitas podemos preparar exámenes. Cuéntanos qué examen es y para cuándo lo necesitas." },
    ],

    ctaTitulo: "¿Tienes dudas sobre horarios o precios?",
    ctaTexto: "Escríbenos directamente y te ayudamos a elegir el pack y el profesor adecuado.",
  },

  // ------------------------------------------------------------
  // PÁGINA DE PROFESORES Y CONTACTO (profesores.html)
  // ------------------------------------------------------------
  profesores: {
    // Foto de fondo de la portada, ej. "fotos/portada.jpg" (suban la foto a una carpeta "fotos" del repositorio).
    // Si queda vacío ("") se muestra un fondo lavanda con el lirio.
    fotoHero: "fotos/laguna.jpg",

    heroTituloHtml: 'Los profesores detrás de cada <span class="correccion">clase</span>',
    heroLead: "Cinco profesores forman hoy la organización. Cada uno con su propia especialidad, pero con el mismo compromiso con el avance del estudiante.",

    listaTitulo: "Nuestros profesores",
    listaTexto: "Iremos sumando más presentaciones a medida que se integren nuevos profesores a la organización.",

    // Para agregar un profesor nuevo en el futuro: copien un bloque { ... } completo
    // y péguenlo antes del corchete "]" que cierra esta lista. No hay límite de profesores.
    // "foto" es opcional: si le ponen una ruta de imagen (ej. "fotos/juan.jpg"), se usa esa
    // foto en vez de las iniciales.
    lista: [
      { iniciales: "P1", etiqueta: "Profesor 1", nombre: "[Nombre del profesor]", descripcion: "[Especialidad: ej. conversación e inglés de negocios. Breve presentación de su experiencia y estilo de clase.]", foto: "" },
      { iniciales: "P2", etiqueta: "Profesor 2", nombre: "[Nombre del profesor]", descripcion: "[Especialidad: ej. preparación de exámenes internacionales (TOEFL, IELTS). Breve presentación.]", foto: "" },
      { iniciales: "P3", etiqueta: "Profesor 3", nombre: "[Nombre del profesor]", descripcion: "[Especialidad: ej. inglés para niños y jóvenes. Breve presentación de su enfoque pedagógico.]", foto: "" },
      { iniciales: "P4", etiqueta: "Profesor 4", nombre: "[Nombre del profesor]", descripcion: "[Especialidad: ej. gramática y escritura académica. Breve presentación de su trayectoria.]", foto: "" },
      { iniciales: "P5", etiqueta: "Profesor 5", nombre: "[Nombre del profesor]", descripcion: "[Especialidad: ej. inglés para viajes y uso cotidiano. Breve presentación de su estilo de clase.]", foto: "" },
    ],

    contactoTitulo: "Contacto",
    contactoTexto: "Escríbenos por el medio que prefieras y te respondemos a la brevedad.",

    // Banda con foto del final de la página (igual que en Inicio y Horarios)
    ctaTitulo: "¿Listo para agendar tu primera clase?",
    ctaTexto: "Revisa los horarios disponibles y los packs de clases antes de decidir.",
  },

  // ------------------------------------------------------------
  // ZONA DOCENTE (docentes.html)
  // ------------------------------------------------------------
  docentes: {
    // Foto de fondo de la portada de la zona docente.
    fotoHero: "fotos/bosque2.jpg",

    // Banda con foto del final de la página (usa la foto de sitio.fotoBanda).
    ctaTitulo: "¿Falta algún material?",
    ctaTexto: "Sube tus recursos a la carpeta de Drive para que todo el equipo pueda usarlos en sus clases.",
  },
};
