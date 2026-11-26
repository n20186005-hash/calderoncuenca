import type { TopicContent } from '../topic-types';
import { MUSEUM_ROUTES } from '../topic-slugs';

export const cercaTopics: TopicContent[] = [
  {
    slug: 'cerca/catedral-nueva',
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Catedral Nueva',
    card: 'Cúpulas azules, fachada desde la plaza, posibles terrazas y criptas y cómo organizar la visita.',
    title: 'Catedral Nueva de Cuenca junto al Parque Calderón',
    description: 'La Catedral Nueva de Cuenca (Inmaculada Concepción) vista desde el Parque Calderón: arquitectura y cúpulas azules, terrazas y criptas, horarios y entradas a confirmar, y cómo combinarla con la plaza.',
    h1: 'La Catedral Nueva desde el Parque Calderón',
    lead: 'La Catedral de la Inmaculada Concepción, conocida como Catedral Nueva, es el edificio que domina un costado del Parque Calderón. Para muchos visitantes es la primera imagen del centro de Cuenca: las cúpulas azules aparecen detrás de los árboles de la plaza. Esta página separa lo que se ve desde el espacio público de lo que exige entrar al recinto.',
    sections: [
      {
        h2: 'Qué ver desde la plaza',
        paragraphs: [
          'Desde el parque se aprecia el volumen del templo, su fachada y, sobre todo, el perfil de las cúpulas que se ha convertido en emblema de la ciudad. Es una lectura gratuita y sin horario de taquilla: basta con situarse en el lado adecuado de la plaza.',
          'Conviene rodear unos pasos para cambiar el fondo y observar cómo la catedral se relaciona con el monumento central y con la glorieta. Esa comparación explica mejor la escala del conjunto que una única foto frontal.'
        ],
        bullets: [
          'Fachada y cúpulas visibles desde el espacio público.',
          'Relación con el monumento a Abdón Calderón y la glorieta.',
          'Encuadres distintos según el lado de la plaza.',
          'Fotografía desde la plaza sin depender de horarios del recinto.'
        ]
      },
      {
        h2: 'Arquitectura y elementos característicos',
        paragraphs: [
          'El templo destaca por su gran escala dentro del tejido del centro histórico y por el color de sus cúpulas. Las descripciones turísticas suelen mencionar también el interior y los espacios elevados o subterráneos, pero las condiciones para recorrerlos no las fija esta guía.',
          'Si te interesa la arquitectura, las fichas del Instituto Nacional de Patrimonio Cultural y la información del propio recinto son las fuentes adecuadas para nombres de estilos, autores y dataciones. Evitamos aquí atribuir fechas o detalles técnicos sin respaldo.'
        ]
      },
      {
        h2: 'Datos básicos y relación con el parque',
        paragraphs: [
          'La catedral se encuentra junto al Parque Calderón, en el Centro Histórico de Cuenca. Es un recinto religioso con administración y usos litúrgicos propios; no forma parte del parque ni comparte sus condiciones de acceso.',
          'La plaza es espacio público y esta guía no ha confirmado una tarifa para entrar a ella. La catedral, sus posibles terrazas o criptas y cualquier visita guiada pueden tener horarios, entradas y restricciones independientes.'
        ],
        note: 'Confirma horarios, tarifas, zonas visitables y normas de fotografía en el propio recinto o en su canal oficial antes de organizar el día.'
      },
      {
        h2: 'Horarios, entradas y actos religiosos',
        paragraphs: [
          'Un templo en uso no funciona como un museo: misas, celebraciones y actos pueden modificar la posibilidad de recorrer el interior en un momento dado. La reapertura del parque en octubre de 2026 no cambia el calendario de la catedral.',
          'Tampoco uses folletos antiguos para fijar precios. La Ruta Francesa de 2016 sirve en esta guía para ubicar calles y monumentos, no para establecer horarios o tarifas vigentes.'
        ],
        bullets: [
          'Consultar horarios de visita y de celebraciones el mismo día.',
          'Preguntar si las terrazas o criptas están accesibles.',
          'Confirmar posibles tarifas y formas de pago.',
          'Respetar las normas de silencio, vestimenta y fotografía.'
        ]
      },
      {
        h2: 'Cómo llegar y combinar la visita',
        paragraphs: [
          'Si ya estás en el Parque Calderón, la catedral está a un paseo de unos pasos: no hace falta transporte. Si vienes de otro punto de la ciudad, llega primero al centro y haz el último tramo a pie desde un punto de descenso legal.',
          'Una combinación razonable es plaza, vista exterior de la Catedral Nueva, Catedral Vieja y Plaza de las Flores. La guía de ruta de una hora y la de medio día proponen órdenes concretos sin exigir entrar a todos los recintos.'
        ]
      },
      {
        h2: 'Fotografía y alrededores',
        paragraphs: [
          'La luz cambia mucho el color de las cúpulas y el contraste con el cielo andino. Prueba un encuadre amplio desde la plaza que incluya árboles y monumento, y otro más cerrado de la fachada.',
          'Para descansar o comer después, esta guía no recomienda locales concretos: consulta las páginas de restaurantes y cafeterías, que explican cómo elegir según carta, horarios y ubicación verificados el mismo día.'
        ]
      }
    ],
    faqs: [
      { q: '¿Se puede entrar gratis a la Catedral Nueva?', a: 'Esta guía no confirma tarifas ni gratuidad del recinto. El parque es espacio público, pero la catedral, sus posibles terrazas y criptas tienen condiciones propias: consúltalas en el templo o en su canal oficial.' },
      { q: '¿Cuál es el horario de visita?', a: 'No se publica un horario verificado aquí. Depende de los actos religiosos y de la administración del recinto; confírmalo el día de tu visita y deja margen en el itinerario.' },
      { q: '¿Se puede subir a las terrazas?', a: 'Las reseñas turísticas mencionan terrazas y criptas, pero esta guía no verifica que estén abiertas ni sus condiciones. Pregunta en el recinto por el acceso, el horario y la posible tarifa.' },
      { q: '¿La Catedral Nueva es la misma que la Catedral Vieja?', a: 'No. La Catedral Nueva es el templo de las cúpulas azules junto al parque; El Sagrario está vinculado al Museo Catedral Vieja. Son edificios distintos con administraciones diferentes.' }
    ],
    related: ['cerca/catedral-vieja', 'cerca/plaza-de-las-flores', 'edificios-historicos', 'ruta-1-hora', 'mejores-fotos', MUSEUM_ROUTES.modern.es],
    sources: ['inpc', 'catedralVieja', 'unesco', 'maps'],
    mentions: ['Catedral Nueva de Cuenca', 'Parque Calderón', 'Museo Catedral Vieja'],
    mapsQuery: 'Catedral de la Inmaculada Concepción, Cuenca, Ecuador',
    placeName: 'Catedral Nueva de Cuenca',
    placeDesc: 'Catedral de la Inmaculada Concepción de Cuenca, el templo de cúpulas azules junto al Parque Calderón en el Centro Histórico.'
  },
  {
    slug: 'cerca/catedral-vieja',
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Catedral Vieja',
    card: 'El Sagrario y el Museo de Arte Religioso: historia, diferencia con la Catedral Nueva y visita independiente.',
    title: 'Catedral Vieja de Cuenca: El Sagrario y su museo',
    description: 'La Catedral Vieja o El Sagrario de Cuenca, hoy vinculada al Museo Catedral Vieja: historia, colecciones de arte religioso, diferencia con la Catedral Nueva y condiciones de visita a confirmar.',
    h1: 'La Catedral Vieja y el Museo de Arte Religioso',
    lead: 'El edificio conocido como El Sagrario o Catedral Vieja suele confundirse con la Catedral Nueva que domina el Parque Calderón. No son el mismo templo: el primero está vinculado a un museo de arte religioso y tiene una administración y unas condiciones de visita propias.',
    sections: [
      {
        h2: 'Dos templos, dos historias',
        paragraphs: [
          'La Catedral Nueva es el gran edificio de cúpulas azules que se levanta junto a la plaza. La Catedral Vieja, o El Sagrario, pertenece a otra etapa de la vida religiosa y urbana de Cuenca y hoy se asocia al Museo Catedral Vieja, según la documentación del Instituto Nacional de Patrimonio Cultural y del Municipio.',
          'Distinguirlos cambia la visita: no se trata de elegir «la entrada de la catedral», sino de decidir qué edificio quieres recorrer y con qué horario cuenta ese día.'
        ],
        note: 'En esta guía, el Parque Calderón, la Catedral Nueva y el Museo Catedral Vieja se tratan siempre como lugares diferentes.'
      },
      {
        h2: 'Qué se puede ver',
        paragraphs: [
          'El Museo de Arte Religioso se presenta en las publicaciones municipales como un espacio con identidad y colección propias. El interés está en el patrimonio religioso y en el propio edificio histórico que lo aloja, no en las vistas desde la plaza.',
          'Esta guía no enumera piezas, salas ni programas expositivos concretos: las colecciones y las salas abiertas pueden variar. Consulta la programación y las condiciones de acceso antes de contar con una visita completa.'
        ],
        bullets: [
          'Edificio histórico de El Sagrario.',
          'Colección y programa del museo: confirmar en su canal.',
          'Posibles exposiciones temporales: verificar fechas.',
          'Normas de fotografía y de recorrido: preguntar en taquilla.'
        ]
      },
      {
        h2: 'Datos básicos y horarios',
        paragraphs: [
          'El museo se encuentra en el Centro Histórico de Cuenca, a poca distancia a pie del Parque Calderón. Tiene horarios, posibles tarifas y restricciones independientes del espacio público y de los actos que se celebren en la plaza.',
          'No uses como referencia los horarios o precios de folletos turísticos de 2016. La forma fiable de planificar es consultar el canal oficial del museo y, al llegar, confirmar en taquilla qué zonas están abiertas.'
        ]
      },
      {
        h2: 'Cómo llegar desde el parque',
        paragraphs: [
          'El recorrido desde la plaza se hace a pie por calles del centro histórico. Es un tramo corto, pero conviene revisar los cruces y el pavimento, sobre todo si llueve o si vas con movilidad reducida.',
          'Si vienes de fuera del centro, llega primero a un punto de descenso legal y continúa caminando; no hace falta buscar estacionamiento junto al museo. La guía de calles y accesos describe el marco de calles del entorno.'
        ]
      },
      {
        h2: 'Un lugar dentro de una ruta',
        paragraphs: [
          'La Catedral Vieja encaja bien en un itinerario que incluya el Parque Calderón, la Catedral Nueva y la Plaza de las Flores: las rutas oficiales de la ciudad relacionan estos puntos en recorridos a pie.',
          'Para no encadenar demasiadas taquillas, elige uno o dos interiores por salida. La guía de medio día propone un orden con descansos y distingue los espacios públicos de los recintos con entrada.'
        ]
      },
      {
        h2: 'Fotografía, comida y alojamiento',
        paragraphs: [
          'Fotografía el exterior desde la calle con normalidad, respetando los accesos y a quienes entren o salgan; en el interior, pregunta por las normas del museo antes de usar la cámara.',
          'Para comer o dormir cerca, esta guía no publica nombres de negocios sin verificarlos: las páginas de restaurantes, cafeterías y hoteles explican cómo elegir según ubicación, carta, horarios y presupuesto comprobados el mismo día.'
        ]
      }
    ],
    faqs: [
      { q: '¿La Catedral Vieja y la Catedral Nueva son el mismo lugar?', a: 'No. La Catedral Nueva es el templo de cúpulas azules junto al Parque Calderón; El Sagrario está vinculado al Museo Catedral Vieja y tiene otra administración, horarios y posibles tarifas.' },
      { q: '¿Cuánto cuesta entrar al museo?', a: 'Esta guía no ha verificado una tarifa vigente. Consulta el canal oficial del museo o la taquilla el día de la visita y pregunta qué incluye la entrada.' },
      { q: '¿Está abierto todos los días?', a: 'No se puede afirmar sin consultar la programación del recinto. Los museos pueden cerrar por mantenimiento, actos o calendario propio: confirma antes de incluirlo en una ruta ajustada.' },
      { q: '¿Se llega caminando desde el Parque Calderón?', a: 'Sí, el recorrido es corto y se hace por calles del Centro Histórico. Revisa los cruces y el pavimento si llueve o si necesitas una ruta con menos desniveles.' }
    ],
    related: ['cerca/catedral-nueva', 'cerca/plaza-de-las-flores', 'cerca/museo-de-las-conceptas', 'edificios-historicos', 'ruta-medio-dia', MUSEUM_ROUTES.remigio.es],
    sources: ['catedralVieja', 'inpc', 'visitCuenca', 'maps'],
    mentions: ['Catedral Vieja de Cuenca', 'Museo Catedral Vieja', 'Parque Calderón', 'Centro Histórico de Cuenca'],
    mapsQuery: 'Museo Catedral Vieja, Cuenca, Ecuador',
    placeName: 'Catedral Vieja de Cuenca',
    placeDesc: 'El Sagrario o Catedral Vieja de Cuenca, hoy vinculada al Museo de Arte Religioso, en el Centro Histórico.'
  },
  {
    slug: 'cerca/plaza-de-las-flores',
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Plaza de las Flores',
    card: 'Mercado de flores, color y fotografía a pocos pasos del parque, con combinación peatonal.',
    title: 'Plaza de las Flores de Cuenca, cerca del Parque Calderón',
    description: 'La Plaza de las Flores de Cuenca: mercado de flores, fotografía, ambiente del Centro Histórico y cómo combinarla a pie con el Parque Calderón y las catedrales.',
    h1: 'La Plaza de las Flores desde el Parque Calderón',
    lead: 'A pocos pasos del Parque Calderón, la Plaza de las Flores ofrece una escena muy distinta: color, puestos de flores y una escala más doméstica que la de la gran plaza cívica. Es una de las paradas que mejor complementan una visita corta al centro.',
    sections: [
      {
        h2: 'Qué encontrarás',
        paragraphs: [
          'El nombre de la plaza se asocia a la venta de flores y a la actividad comercial que la rodea. Es un espacio vivo: lo que ves depende del día, de la hora y de la temporada, así que conviene no esperar una escena idéntica a la de una fotografía de archivo.',
          'Esta guía no enumera puestos concretos, precios ni horarios de venta. La recomendación es recorrerla sin prisa, observar y preguntar directamente si quieres comprar algo.'
        ],
        bullets: [
          'Puestos y arreglos florales: presencia y variedad variables.',
          'Fachadas y calles del centro como telón de fondo.',
          'Actividad comercial cotidiana, no una exposición permanente.',
          'Precios y disponibilidad: consultar en el momento.'
        ]
      },
      {
        h2: 'Relación con el Parque Calderón',
        paragraphs: [
          'La combinación es sencilla porque ambos puntos pertenecen al mismo tejido peatonal del Centro Histórico y aparecen en las rutas turísticas oficiales de la ciudad. Salir de la plaza mayor, pasar por las catedrales y llegar a la Plaza de las Flores es un paseo coherente.',
          'La diferencia de escala es justamente lo interesante: frente al monumento y los edificios cívicos, aquí manda el comercio de barrio. Esa transición ayuda a entender que el centro histórico no es solo un conjunto de monumentos.'
        ]
      },
      {
        h2: 'Datos prácticos',
        paragraphs: [
          'Es un espacio público del centro, por lo que no depende de una taquilla ni de una entrada para ser recorrido. Lo que sí varía es la actividad comercial: apertura de puestos, afluencia y condiciones de circulación.',
          'Si vas con niños o con movilidad reducida, revisa los cruces del tramo desde el parque y el estado del pavimento. La guía de accesibilidad recuerda qué mejoras se han comunicado y qué no está auditado.'
        ],
        note: 'No se publican aquí nombres de floristerías, precios ni horarios de apertura: no han sido verificados.'
      },
      {
        h2: 'Fotografía con criterio',
        paragraphs: [
          'El color de las flores y la luz de la mañana dan lugar a encuadres muy distintos a los de la plaza mayor. Busca composiciones que incluyan las fachadas del entorno para situar la escena en Cuenca.',
          'Si fotografías a vendedores o clientes de cerca, pide permiso. Es un lugar de trabajo cotidiano, no un decorado, y esa consideración forma parte de visitar el centro con respeto.'
        ]
      },
      {
        h2: 'Cómo encajarlo en una ruta y dónde descansar',
        paragraphs: [
          'En una ruta de una hora, la Plaza de las Flores funciona como segundo o tercer punto después del parque y las catedrales. En una de medio día, puede enlazarse con San Francisco, Calle Larga y la ribera del Tomebamba.',
          'Para una pausa, consulta las guías de cafeterías y de comida típica de este sitio: explican cómo elegir un local según carta, horarios y precios comprobados el mismo día, en lugar de publicar una lista de nombres sin verificar.'
        ]
      }
    ],
    faqs: [
      { q: '¿Dónde está la Plaza de las Flores?', a: 'En el Centro Histórico de Cuenca, a poca distancia a pie del Parque Calderón. Aparece en las rutas oficiales que enlazan el parque con las catedrales y otras plazas del centro.' },
      { q: '¿Cuesta algo visitarla?', a: 'Es un espacio público, así que recorrerlo no depende de una entrada. Otra cosa es la compra de flores o productos: esos precios se consultan directamente en los puestos.' },
      { q: '¿A qué hora hay más puestos?', a: 'Esta guía no verifica horarios ni disponibilidad de los puestos. La actividad cambia según el día y la temporada; si vas con un objetivo concreto, consulta en el lugar.' },
      { q: '¿Se puede combinar con el Parque Calderón en una hora?', a: 'Sí: parque, catedrales por el exterior y Plaza de las Flores forman un paseo corto y coherente. La guía de ruta de 1 hora propone un orden con punto de inicio y fin.' }
    ],
    related: ['cerca/catedral-vieja', 'cerca/catedral-nueva', 'cerca/plaza-san-francisco', 'ruta-1-hora', 'mejores-fotos'],
    sources: ['visitCuenca', 'inpc', 'maps'],
    mentions: ['Plaza de las Flores', 'Parque Calderón', 'Centro Histórico de Cuenca'],
    mapsQuery: 'Plaza de las Flores, Cuenca, Ecuador',
    placeName: 'Plaza de las Flores',
    placeDesc: 'Plaza del Centro Histórico de Cuenca, conocida por el comercio de flores, a pocos pasos del Parque Calderón.'
  },
  {
    slug: 'cerca/seminario-san-luis',
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Seminario San Luis',
    card: 'Edificio histórico del entorno, qué zonas pueden visitarse y cómo integrarlo en un paseo corto.',
    title: 'Seminario San Luis de Cuenca, cerca del Parque Calderón',
    description: 'El Seminario San Luis en el Centro Histórico de Cuenca: edificio histórico junto al entorno del Parque Calderón, ambiente del barrio, accesos visitables a confirmar y cómo incluirlo en una ruta a pie.',
    h1: 'El Seminario San Luis en el centro de Cuenca',
    lead: 'El Seminario San Luis aparece en las rutas y descripciones del Centro Histórico como uno de los inmuebles de carácter histórico y educativo del entorno del Parque Calderón. Es un edificio con uso propio, no una atracción con taquilla, y eso condiciona cómo debe visitarse.',
    sections: [
      {
        h2: 'Qué es y dónde se ubica',
        paragraphs: [
          'Se trata de un inmueble histórico vinculado a la vida religiosa y formativa de la ciudad, situado en el ámbito del centro histórico cercano al parque. Forma parte del conjunto de edificios que dan carácter al trazado urbano, junto a las catedrales y a otras instituciones.',
          'Esta guía no fija una dirección exacta, una fecha de fundación ni una descripción arquitectónica detallada sin una ficha de patrimonio que la respalde. Para esos datos, consulta al INPC y a la documentación municipal.'
        ],
        note: 'Un edificio con uso activo no es automáticamente visitable: pregunta qué zonas están abiertas y en qué horario antes de organizar la visita.'
      },
      {
        h2: 'Qué ver desde el exterior',
        paragraphs: [
          'La lectura más accesible es urbana: observar cómo el inmueble se inserta en la manzana, qué relación guarda con las calles del centro y cómo convive con la escala de la plaza mayor y de los templos cercanos.',
          'Ese tipo de observación no requiere entrar ni pagar, y es especialmente interesante si recorres el centro con criterio de conjunto histórico en lugar de ir de monumento en monumento.'
        ],
        bullets: [
          'Inserción del edificio en la traza de calles del centro.',
          'Relación de escala con plazas y catedrales cercanas.',
          'Fachadas y accesos visibles desde la vía pública.',
          'Continuidad de los usos educativos y religiosos del entorno.'
        ]
      },
      {
        h2: 'Accesos y condiciones de visita',
        paragraphs: [
          'Las zonas que pueden recorrerse, los horarios y las normas dependen de la institución que gestiona el edificio. Puede haber actividades, actos o periodos en los que el acceso esté limitado.',
          'Si tu plan depende de entrar, confirma antes con la administración del lugar. No des por válido un horario publicado hace años en una guía de viaje: es el tipo de dato que antes caduca.'
        ]
      },
      {
        h2: 'Cómo llegar desde el Parque Calderón',
        paragraphs: [
          'El recorrido se hace a pie dentro del Centro Histórico. Desde la plaza, toma como referencia las calles Simón Bolívar, Mariscal Sucre, Benigno Malo y Luis Cordero y confirma en un mapa el tramo concreto antes de salir.',
          'Es un paseo corto, pero con cruces y pavimento de distintas épocas. Si llueve o vas con niños, revisa el trayecto con calma; la guía de calles y accesos amplía este punto.'
        ]
      },
      {
        h2: 'Encajarlo en una ruta y servicios cercanos',
        paragraphs: [
          'El Seminario San Luis funciona mejor como punto de una ruta peatonal que como destino aislado: combínalo con el parque, las catedrales, la Plaza de las Flores y San Francisco siguiendo las rutas oficiales de la ciudad.',
          'Para comer, descansar o dormir en la zona, las guías de restaurantes, cafeterías y hoteles de este sitio explican cómo comparar opciones y qué verificar el mismo día, sin publicar nombres de negocios no comprobados.'
        ]
      }
    ],
    faqs: [
      { q: '¿Se puede visitar el interior del Seminario San Luis?', a: 'Esta guía no verifica qué zonas son visitables ni en qué horario. Es un edificio con uso propio: confirma las condiciones de acceso con la institución antes de incluirlo en tu plan.' },
      { q: '¿Hay que pagar entrada?', a: 'No se publica una tarifa verificada. Si existe una visita organizada, sus condiciones las fija la administración del edificio; consúltalas directamente.' },
      { q: '¿Está lejos del Parque Calderón?', a: 'Se encuentra en el ámbito del Centro Histórico, dentro de un paseo corto desde la plaza. Confirma el tramo concreto en un mapa y revisa los cruces antes de salir.' },
      { q: '¿Qué más se puede ver cerca?', a: 'La Catedral Nueva, la Catedral Vieja, la Plaza de las Flores y la Plaza San Francisco forman con el parque un recorrido peatonal coherente por el centro.' }
    ],
    related: ['cerca/plaza-de-las-flores', 'cerca/catedral-vieja', 'edificios-historicos', 'ruta-medio-dia', 'calles-y-accesos'],
    sources: ['inpc', 'visitCuenca', 'maps'],
    mentions: ['Seminario San Luis', 'Parque Calderón', 'Centro Histórico de Cuenca'],
    mapsQuery: 'Seminario San Luis, Cuenca, Ecuador',
    placeName: 'Seminario San Luis',
    placeDesc: 'Inmueble histórico del Centro Histórico de Cuenca, cerca del Parque Calderón, con uso religioso y formativo propio.'
  },
  {
    slug: 'cerca/museo-de-las-conceptas',
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Museo de las Conceptas',
    card: 'Antiguo convento, colecciones y visita de interior con horarios y entradas a confirmar.',
    title: 'Museo de las Conceptas de Cuenca: visita desde el Parque Calderón',
    description: 'El Museo de las Conceptas de Cuenca, en un antiguo convento del Centro Histórico: temas de la colección, relación con el Parque Calderón y cómo confirmar horarios, entradas y salas abiertas.',
    h1: 'El Museo de las Conceptas cerca del Parque Calderón',
    lead: 'El Museo de las Conceptas es una de las visitas de interior que suelen añadirse a un recorrido por el Centro Histórico de Cuenca. Su interés está en el edificio conventual y en las colecciones que conserva, un contraste deliberado con los espacios abiertos del Parque Calderón.',
    sections: [
      {
        h2: 'Qué es',
        paragraphs: [
          'El museo ocupa un inmueble de origen conventual del centro y se dedica a la conservación y presentación de patrimonio cultural y religioso. Es un recinto con identidad propia: no depende del parque ni comparte sus condiciones de acceso.',
          'Esta guía no enumera salas, piezas concretas ni exposiciones temporales vigentes. Ese tipo de detalle cambia con la programación y debe consultarse en el canal del museo.'
        ],
        bullets: [
          'Inmueble histórico de origen conventual.',
          'Colecciones y exposiciones: verificar programa vigente.',
          'Visita de interior, sujeta a horario del recinto.',
          'Normas de fotografía y recorrido: preguntar en taquilla.'
        ]
      },
      {
        h2: 'Datos básicos, horarios y entradas',
        paragraphs: [
          'El museo tiene horarios, posibles tarifas y restricciones independientes del espacio público. Puede haber cierres por mantenimiento, montaje de exposiciones o calendario institucional.',
          'Para planificar, consulta el canal oficial del museo el día de la visita y confirma en taquilla qué salas están abiertas y qué incluye la entrada. No uses los horarios o precios de folletos turísticos antiguos.'
        ],
        note: 'Esta guía no publica tarifas ni horarios del museo: no han sido verificados y son datos que cambian.'
      },
      {
        h2: 'Cómo llegar desde el parque',
        paragraphs: [
          'El trayecto desde el Parque Calderón se hace a pie por calles del Centro Histórico. Conviene trazarlo en un mapa antes de salir y revisar los cruces, especialmente si llueve o si el grupo incluye niños o personas con movilidad reducida.',
          'Si vienes de otra zona de la ciudad, llega al centro y continúa caminando desde un punto de descenso legal. Buscar estacionamiento junto al museo no suele ser el plan más sencillo en un casco histórico.'
        ]
      },
      {
        h2: 'Historia, cultura y conjunto urbano',
        paragraphs: [
          'Los conventos y edificios religiosos del centro forman parte del tejido que da carácter al conjunto inscrito por UNESCO. Recorrer uno de ellos ayuda a entender la ciudad más allá de sus plazas: la vida institucional, los patios y los espacios interiores.',
          'Para fechas, autorías y estilos, acude a las fichas del INPC y a la documentación del propio museo. La ficha UNESCO aporta el contexto del Centro Histórico, no una declaración individual de cada edificio.'
        ]
      },
      {
        h2: 'Ruta, descanso y fotografía',
        paragraphs: [
          'En un itinerario de medio día, el museo funciona bien como la única visita de interior larga: deja el resto del recorrido para plazas, fachadas y un paseo por Calle Larga o la ribera del Tomebamba.',
          'Fotografía el exterior con normalidad y respeta las normas del interior. Para la pausa posterior, las guías de cafeterías y comida típica de este sitio explican cómo elegir un lugar según carta, horarios y precios comprobados el mismo día.'
        ]
      }
    ],
    faqs: [
      { q: '¿Cuánto cuesta entrar al Museo de las Conceptas?', a: 'Esta guía no ha verificado una tarifa vigente. Consulta el canal oficial del museo o la taquilla y pregunta qué zonas y exposiciones incluye la entrada.' },
      { q: '¿Cuál es el horario?', a: 'No se publica aquí un horario comprobado. Los museos pueden cerrar por mantenimiento o calendario propio; confírmalo el día de la visita antes de fijar una hora.' },
      { q: '¿Está lejos del Parque Calderón?', a: 'Está en el Centro Histórico y el recorrido se hace a pie. Traza el tramo en un mapa y revisa cruces y pavimento, sobre todo con lluvia.' },
      { q: '¿Se permite fotografiar el interior?', a: 'Las normas las fija el museo y pueden variar según la sala o la exposición. Pregunta en taquilla antes de usar la cámara o el flash.' }
    ],
    related: ['cerca/catedral-vieja', 'cerca/plaza-san-francisco', 'ruta-medio-dia', 'edificios-historicos', 'visitar-con-lluvia', MUSEUM_ROUTES.remigio.es],
    sources: ['inpc', 'unesco', 'visitCuenca', 'maps'],
    mentions: ['Museo de las Conceptas', 'Parque Calderón', 'Centro Histórico de Cuenca'],
    mapsQuery: 'Museo de las Conceptas, Cuenca, Ecuador',
    placeName: 'Museo de las Conceptas',
    placeDesc: 'Museo de origen conventual en el Centro Histórico de Cuenca, dedicado al patrimonio cultural y religioso.'
  },
  {
    slug: 'cerca/plaza-san-francisco',
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Plaza San Francisco',
    card: 'Plaza histórica, comercio tradicional y cómo enlazarla con el parque en una ruta a pie.',
    title: 'Plaza San Francisco de Cuenca, cerca del Parque Calderón',
    description: 'La Plaza San Francisco de Cuenca: plaza histórica, iglesia y comercio tradicional del Centro Histórico, y cómo enlazarla a pie con el Parque Calderón dentro de una ruta de media jornada.',
    h1: 'La Plaza San Francisco y el Parque Calderón',
    lead: 'La Plaza San Francisco representa otra faceta del Centro Histórico: una plaza vinculada al comercio tradicional y a la vida de barrio, distinta en escala y ambiente de la gran plaza cívica del Parque Calderón. Unir ambas a pie es una de las rutas más sencillas del centro.',
    sections: [
      {
        h2: 'Qué encontrarás',
        paragraphs: [
          'La plaza se asocia a un templo y a una actividad comercial de larga tradición en el centro. Es un espacio de uso cotidiano, no un recinto con horario de taquilla, y su ambiente cambia según la hora, el día y la temporada.',
          'Esta guía no enumera tiendas concretas, precios ni horarios de apertura. Lo más fiable es recorrerla, observar y preguntar directamente si te interesa un producto o un servicio.'
        ],
        bullets: [
          'Plaza y templo como referencia del conjunto.',
          'Comercio tradicional del entorno, sujeto a horarios propios.',
          'Escena urbana cotidiana, no una atracción con entrada.',
          'Precios y disponibilidad: consultar en el lugar.'
        ]
      },
      {
        h2: 'Relación con el Parque Calderón',
        paragraphs: [
          'Ambas plazas pertenecen al mismo tejido peatonal y aparecen en las rutas oficiales de la ciudad como puntos que pueden enlazarse en un paseo corto. La comparación es instructiva: una plaza cívica con monumento y catedrales frente a una plaza de comercio y vecindad.',
          'Ese contraste es una de las razones por las que conviene recorrer el centro a pie en lugar de limitarse a «ver el parque»: el valor del conjunto está en la relación entre sus espacios.'
        ]
      },
      {
        h2: 'Datos prácticos y accesos',
        paragraphs: [
          'La plaza es espacio público; el templo y los locales tienen condiciones independientes. Si piensas entrar a la iglesia, confirma horarios y respeta los actos religiosos en curso.',
          'El trayecto desde el Parque Calderón incluye cruces y pavimento de distintas épocas. Con lluvia, con niños o con movilidad reducida, revisa el recorrido concreto antes de salir y consulta la guía de accesibilidad.'
        ],
        note: 'No se publican nombres de comercios, precios ni horarios sin verificación. La actividad comercial puede variar de un día a otro.'
      },
      {
        h2: 'Cómo combinarla en una ruta',
        paragraphs: [
          'Una secuencia razonable de media jornada es: Parque Calderón, Catedral Nueva y Catedral Vieja por el exterior, Plaza de las Flores, Plaza San Francisco y, si queda tiempo, Calle Larga hacia el río Tomebamba.',
          'Elige uno o dos interiores con horario confirmado y deja el resto para el paseo. Las guías de rutas de este sitio detallan puntos de inicio y fin y distinguen los espacios públicos de los recintos con posibles entradas.'
        ]
      },
      {
        h2: 'Fotografía, comida y descanso',
        paragraphs: [
          'Los encuadres que incluyen la actividad comercial y las fachadas del entorno cuentan mejor la escena que una foto aislada del templo. Si fotografías a vendedores de cerca, pide permiso: es su lugar de trabajo.',
          'Para una pausa, consulta las guías de comida típica, restaurantes y cafeterías: explican cómo elegir según carta, ubicación y precios comprobados el mismo día, en lugar de recomendar negocios sin verificar.'
        ]
      }
    ],
    faqs: [
      { q: '¿Dónde está la Plaza San Francisco?', a: 'En el Centro Histórico de Cuenca, dentro del recorrido peatonal que parte del Parque Calderón y pasa por otras plazas y catedrales. Confirma el tramo concreto en un mapa antes de salir.' },
      { q: '¿Hay que pagar por visitarla?', a: 'La plaza es espacio público. Otra cosa es entrar al templo o comprar en los locales del entorno: esas condiciones son independientes y se consultan en el lugar.' },
      { q: '¿Se puede ir caminando desde el Parque Calderón?', a: 'Sí, es un paseo corto por el centro histórico. Revisa los cruces y el pavimento si llueve o si vas con niños o con movilidad reducida.' },
      { q: '¿Qué más se puede ver en la misma ruta?', a: 'Catedral Nueva, Catedral Vieja, Plaza de las Flores, Museo de las Conceptas, Calle Larga y la ribera del Tomebamba aparecen en las rutas oficiales y en los itinerarios de esta guía.' }
    ],
    related: ['cerca/plaza-de-las-flores', 'cerca/museo-de-las-conceptas', 'cerca/catedral-vieja', 'ruta-medio-dia', 'mejores-fotos', MUSEUM_ROUTES.modern.es],
    sources: ['visitCuenca', 'inpc', 'maps'],
    mentions: ['Plaza San Francisco', 'Parque Calderón', 'Centro Histórico de Cuenca'],
    mapsQuery: 'Plaza San Francisco, Cuenca, Ecuador',
    placeName: 'Plaza San Francisco',
    placeDesc: 'Plaza histórica del Centro Histórico de Cuenca, vinculada a la iglesia y al comercio tradicional, cerca del Parque Calderón.'
  }
];
