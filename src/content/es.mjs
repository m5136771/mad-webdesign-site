export default {
  htmlLang: 'es-US',
  title: 'MAD Web Design | Páginas web para pequeños negocios en Salisbury, MD',
  description: 'Vea su página web terminada antes de pagar nada. Páginas en español, inglés y portugués para pequeños negocios en el Lower Shore de Maryland.',
  skip: 'Ir al contenido',
  languageNav: 'Idioma',
  whatsappShort: 'WhatsApp',

  hero: {
    title: 'Vea su página web antes de pagarla.',
    lead: 'Una página web habla de su negocio y cualquiera puede abrirla en el celular. Nosotros la hacemos, cuidamos que funcione y la cambiamos cuando usted lo pida. Primero la ve, y solo paga si le gusta.',
    from: 'Desde {price} al mes',
    fromNote: 'Nada que pagar por adelantado. Todos los precios están en esta página.',
    nameLabel: 'Nombre de su negocio',
    tradeLabel: 'A qué se dedica',
    cta: 'Mandar por WhatsApp',
    caption: 'Esto es solo un ejemplo. La suya tendrá su trabajo, sus fotos y sus palabras.',
  },
  trades: { cleaning: 'Limpieza', food: 'Comida', yard: 'Jardinería', painting: 'Pintura', salon: 'Salón' },

  sample: {
    label: 'Página de ejemplo',
    defaultName: 'Su Negocio',
    services: 'Servicios',
    button: 'Escríbanos',
    nav: ['Inicio', 'Servicios', 'Fotos', 'Nosotros'],
    book: 'Reservar hora',
    news: 'Fotos nuevas de este mes',
    cleaning: { headline: 'Llegue a casa y encuentre todo limpio.', list: ['Limpieza de casas', 'Limpieza por mudanza', 'Oficinas'] },
    food: { headline: 'Recién hecho, como a usted le gusta.', list: ['Almuerzo y cena', 'Para llevar', 'Fiestas y eventos'] },
    yard: { headline: 'Un jardín para disfrutar.', list: ['Corte de césped', 'Mulch y jardineras', 'Limpieza de hojas'] },
    painting: { headline: 'Color nuevo, acabado limpio.', list: ['Interiores', 'Exteriores', 'Terrazas y puertas'] },
    salon: { headline: 'Salga sintiéndose usted.', list: ['Corte y peinado', 'Color', 'Uñas'] },
  },
  order: {
    message: 'Hola Michael, quiero ver una página web para mi negocio.',
    messageNamed: 'Hola Michael, quiero ver una página web para {name} ({trade}).',
    choices: 'Mi pedido:',
  },

  builder: {
    title: 'Elija lo que necesita',
    intro: 'Aquí usamos palabras sencillas. Si quiere saber exactamente cómo hacemos algo, abra “Detalles técnicos” al lado.',
    baseTitle: 'Empiece con la página web',
    monthlyTitle: 'Agregue más, con pago cada mes',
    onceTitle: 'Agregue más, con un solo pago',
    perMonth: '/mes',
    once: 'una vez',
    items: {
      base: ['Página web', 'Todo esto viene incluido:'],
      pages: ['Más páginas', 'Hasta cinco páginas. Espacio para más fotos, cada tipo de trabajo que hace o su historia.'],
      booking: ['El cliente elige la hora', 'Escoge el día y la hora en su página, y el pedido le llega a usted.'],
      google: ['Novedades en Google cada mes', 'Cada mes ponemos fotos nuevas y un texto corto donde la gente lo encuentra en Google.'],
      brand: ['Logo y colores', 'Un logo y colores que combinan para su página, su camioneta, sus camisetas y sus tarjetas.'],
      ai: ['Ayuda de la inteligencia artificial', 'Un ayudante en la computadora que escribe respuestas, presupuestos y publicaciones para que usted las revise. Lo dejamos listo y le enseñamos a usarlo.'],
    },
    included: [
      'Fácil de leer y de usar en el celular',
      'En español, inglés y portugués',
      'Un botón para que la gente le escriba por WhatsApp',
      'Su negocio en Google y Yelp, para que lo encuentre la gente de su zona',
      'Cuidamos que funcione y la cambiamos cuando usted lo pida',
    ],
    orderTitle: 'Su pedido',
    monthlyTotal: 'Cada mes',
    onceTotal: 'Una vez',
    today: 'A pagar hoy',
    note: 'Mandarlo no cuesta nada. Usted paga solo después de ver la página y decir que sí.',
    seeSample: 'Ver mi página',
  },

  steps: {
    title: 'Qué pasa después',
    items: [
      ['Usted nos cuenta qué hace', 'Mande su pedido por WhatsApp o llame. Le hacemos unas preguntas. Si tiene fotos de su trabajo, mándelas también.'],
      ['Hacemos su página web', 'Le mandamos un mensaje con un enlace. Tóquelo y su página se abre en el celular. Enséñesela a su familia.'],
      ['Usted decide', 'Si le gusta, diga que sí. Entonces todos pueden verla y usted empieza a pagar. Si no le gusta, no debe nada.'],
    ],
  },

  tech: {
    label: 'Detalles técnicos',
    base: [
      ['La página', 'HTML, CSS y un poco de JavaScript, sin constructor de páginas y sin plugins. La diseñamos primero para una pantalla de 320 píxeles y de ahí la ampliamos. Las fotos se comprimen en WebP para que abra aunque la señal sea débil.'],
      ['Idiomas', 'Cada idioma es una página aparte, con su propia dirección, conectada con etiquetas hreflang para que Google muestre la correcta. No usamos un widget de traducción automática.'],
      ['WhatsApp', 'Un enlace wa.me con el primer mensaje ya escrito. Abre la aplicación en el celular y WhatsApp Web en la computadora.'],
      ['Google y Yelp', 'Reclamamos y verificamos su Perfil de Empresa en Google y su página de Yelp junto con usted. En Google, usted sigue como propietario principal y nosotros entramos como administradores. La página lleva datos estructurados LocalBusiness que coinciden con sus perfiles.'],
      ['Mantenimiento', 'La página son archivos estáticos en una red de distribución de contenido (CDN), con un certificado HTTPS que se renueva solo. No hay base de datos ni acceso de administrador que atacar. Cada cambio queda guardado en Git, así que podemos deshacerlo.'],
    ],
    pages: 'Cada página tiene su propia dirección, título y descripción para los buscadores, y va en el sitemap que enviamos a Google Search Console.',
    booking: 'Puede ser un formulario de pedido o una herramienta de reservas conectada a su calendario, según cómo trabaje. Con el calendario conectado, la misma hora no se reserva dos veces.',
    google: 'Publicamos desde su Perfil de Empresa en Google. Cada mes también revisamos que el horario, las categorías y la zona de servicio sigan correctos.',
    brand: 'Recibe el logo en archivos vectoriales (SVG y PDF) y en PNG, los colores en valores hex, RGB y CMYK, y fuentes con licencia para uso comercial.',
    ai: 'Configuramos un asistente como Claude o ChatGPT con sus servicios, precios y forma de hablar, y escribimos los prompts de las tareas que usted repite. Nada le llega al cliente hasta que usted lo lea.',
    steps: [
      'Preguntamos por sus servicios, su zona, su horario y las dudas más comunes de sus clientes. Las respuestas definen el orden de la página y los términos de búsqueda del texto.',
      'La vista previa está en una dirección no listada, marcada con noindex, así que no sale en Google hasta que usted la apruebe. La probamos en tamaños de iPhone y Android, y revisamos el contraste y el uso con teclado según WCAG 2.2 AA.',
      'Apuntamos su dominio a la página por DNS, activamos HTTPS, enviamos el sitemap a Google Search Console y probamos cada formulario y botón en la página publicada.',
    ],
    about: 'Esta página no usa constructor, plantilla ni framework. Es HTML, CSS y un script pequeño, convertidos en páginas estáticas en tres idiomas por un programa corto en Node.js. Pruebas automáticas revisan los enlaces, los precios y las traducciones.',
  },

  work: {
    title: 'Páginas que ya hicimos',
    visit: 'Visitar {name}',
    forestry: 'Un forestal de Snow Hill, Maryland, que ayuda a la gente a cuidar sus tierras. La página está en inglés.',
    homeeco: 'Productos de todos los días que cuidan más la tierra, de Belém, Brasil. La página está en portugués.',
  },

  about: {
    title: 'Usted habla con Michael',
    text: [
      'Soy Michael A. DiPaolo, de Salisbury. El nombre MAD son mis iniciales, y esa firma es mía.',
      'Usted no tiene que saber ninguna palabra técnica. Para eso estoy yo.',
      'Hablo español, inglés y portugués. Conversamos en el idioma que le sea más fácil.',
    ],
  },

  faq: {
    title: 'Preguntas comunes',
    items: [
      ['¿Cuánto cuesta?', 'La página cuesta {price} al mes, sin nada que pagar por adelantado. Puede agregar más cosas de la lista de arriba, y ahí están todos los precios. No paga nada hasta ver la página y decir que sí.'],
      ['¿Tengo que saber de computadoras?', 'No. Si sabe mandar un mensaje en el celular, con eso basta. Del resto nos encargamos nosotros.'],
      ['Ya tengo Facebook e Instagram. ¿Necesito una página web?', 'Siga usándolos. Funcionan bien con la gente que ya lo sigue. La página es para todos los demás. Es un solo lugar que muestra qué hace, dónde trabaja y cómo llamarlo, aunque no usen Facebook.'],
      ['Ya tengo una página web. ¿Me pueden ayudar?', 'Sí. Hacemos una nueva para que la vea, y usted se queda con la que más le guste.'],
      ['¿Qué necesitan de mí?', 'El nombre del negocio, qué hace, dónde trabaja y cómo lo contactan sus clientes. Las fotos de su trabajo ayudan mucho. Solo las mostramos si usted nos deja.'],
    ],
  },

  contact: {
    title: '¿Prefiere no usar WhatsApp?',
    lead: 'Llame, escriba un correo o deje su nombre y teléfono aquí.',
    name: 'Su nombre',
    business: 'Nombre del negocio',
    reach: 'Teléfono o correo',
    message: 'Algo que quiera contarnos (opcional)',
    send: 'Enviar mis datos',
    bot: 'Deje esto en blanco',
  },

  thanks: {
    slug: 'gracias',
    title: 'Recibimos sus datos',
    text: 'Michael le va a responder. Si quiere hablar antes, mándele un mensaje por WhatsApp.',
    cta: 'Escribir a Michael por WhatsApp',
    home: 'Volver a la página principal',
  },

  privacy: {
    slug: 'privacidad',
    title: 'Privacidad',
    sections: [
      ['Qué recibimos', 'Si llena el formulario, recibimos su nombre, el nombre de su negocio, su teléfono o correo y su mensaje. El nombre que escribe en el ejemplo de la página principal se queda en su navegador, a menos que decida mandárnoslo por WhatsApp.'],
      ['Cómo lo usamos', 'Lo usamos para responderle y para hacer su página. No vendemos sus datos.'],
      ['Servicios que usamos', 'Netlify aloja esta página y guarda los mensajes del formulario. Google Analytics cuenta las visitas y usa cookies para hacerlo. Si nos escribe por WhatsApp, esa conversación sigue la política de WhatsApp.'],
      ['Sus opciones', 'Puede pedirnos ver, corregir o borrar sus datos cuando quiera. Escriba a {email}.'],
    ],
  },
  footer: { place: 'Salisbury, Maryland', privacy: 'Privacidad' },
};
