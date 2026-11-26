import type { TopicContent } from '../topic-types';
import { MUSEUM_ROUTES } from '../topic-slugs';

export const museumTopics: TopicContent[] = [
  {
    slug: MUSEUM_ROUTES.remigio.es,
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Museo Remigio Crespo Toral',
    card: 'Una casa museo en Calle Larga, con patrimonio cuencano y una salida hacia el Barranco.',
    title: 'Museo Remigio Crespo Toral en Cuenca | Cómo llegar',
    description: 'Visita la Casa Museo Remigio Crespo Toral desde el Parque Calderón. Ubica su entrada en Calle Larga y planifica el paseo al Barranco.',
    h1: 'Visitar el Museo Remigio Crespo Toral',
    lead: 'Esta casa museo de Calle Larga reúne piezas de la historia de Cuenca sobre el río Tomebamba. Puedes llegar desde el Parque Calderón por el centro histórico y dejar el paseo junto al río para después.',
    sections: [
      {
        h2: 'Qué ver en la casa museo',
        paragraphs: ['La colección municipal incluye pintura, escultura, mobiliario y piezas arqueológicas. El museo también custodia el Archivo Histórico con los primeros libros de Cabildo. Consulta la programación para saber qué se exhibe durante tu visita y pregunta por separado si quieres hacer una consulta de archivo.']
      },
      {
        h2: 'Por dónde llegar desde el Parque Calderón',
        paragraphs: ['Sal por el lado de la Catedral Vieja, toma Luis Cordero hacia el sur hasta Calle Larga y gira a la izquierda en dirección a Presidente Borrero. Busca el número 7-27 en Calle Larga. En el mapa, elige la entrada de Calle Larga si tu destino es el museo.'],
        note: 'Si necesitas un ingreso sin escalones o acceso a un piso concreto, consulta al museo antes de salir. Pide detalles de la entrada desde Calle Larga y del recorrido interior.'
      },
      {
        h2: 'Horario y entrada para la fecha de visita',
        paragraphs: ['La ficha de Cultura Cuenca anuncia de 09:00 a 16:45 de lunes a viernes y de 09:00 a 17:00 los sábados, domingos y feriados. Confirma el último ingreso y el costo con el museo, especialmente en feriados o si piensas llegar al cierre.']
      },
      {
        h2: 'Cómo combinarlo con el Barranco',
        paragraphs: ['Para una parada breve, vuelve por Calle Larga después del museo. Si quieres seguir hacia el Tomebamba, reserva ese tramo como paseo aparte. Revisa en el mapa dónde bajar y por dónde volver a subir, especialmente si llueve o necesitas evitar escaleras.']
      }
    ],
    faqs: [
      { q: '¿En qué calle está la entrada?', a: 'En Calle Larga 7-27, junto a Presidente Borrero, según la ficha de Cultura Cuenca.' },
      { q: '¿Puedo consultar el Archivo Histórico durante la visita?', a: 'Pregunta al museo por el procedimiento de consulta y los documentos disponibles antes de planificar la visita.' },
      { q: '¿Hay que bajar al río para llegar desde el parque?', a: 'Puedes llegar por Luis Cordero y Calle Larga, por la parte alta del Barranco.' }
    ],
    related: ['cerca/museo-de-las-conceptas', 'cerca/catedral-vieja', MUSEUM_ROUTES.modern.es],
    sources: ['remigio', 'holidayAgenda'],
    mapsQuery: 'Museo Municipal Remigio Crespo Toral, Calle Larga 7-27, Cuenca, Ecuador',
    placeName: 'Museo Municipal Remigio Crespo Toral',
    placeDesc: 'Casa museo municipal en Calle Larga, en el Barranco del río Tomebamba.'
  },
  {
    slug: MUSEUM_ROUTES.modern.es,
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Museo Municipal de Arte Moderno',
    card: 'Exposiciones de arte en la antigua Casa de la Temperancia de San Sebastián.',
    title: 'Museo de Arte Moderno de Cuenca | Visita en San Sebastián',
    description: 'Cómo caminar desde el Parque Calderón al Museo Municipal de Arte Moderno de Cuenca, dónde está la entrada y cómo consultar las exposiciones.',
    h1: 'Visitar el Museo Municipal de Arte Moderno de Cuenca',
    lead: 'En el barrio San Sebastián, la antigua Casa de la Temperancia alberga el Museo Municipal de Arte Moderno. Desde el Parque Calderón, Mariscal Sucre te lleva al museo y a la plaza del barrio.',
    sections: [
      {
        h2: 'Qué puedes encontrar en el museo',
        paragraphs: ['Consulta la agenda de exposiciones si te interesa un artista o una obra en particular. La colección reúne pintura, grabado, escultura, fotografía y textiles de los siglos XX y XXI. El programa también incluye muestras contemporáneas y actividades de mediación.']
      },
      {
        h2: 'Caminar por Mariscal Sucre hasta San Sebastián',
        paragraphs: ['Desde el lado de la Catedral Nueva del Parque Calderón, sigue Mariscal Sucre hacia el oeste hasta Coronel Talbot. El museo identifica su dirección como Sucre 15-27 y Coronel Talbot. Usa ese cruce para orientarte al llegar a la plaza de San Sebastián.'],
        note: 'Consulta al museo por un acceso sin escalones y por la circulación entre las salas si necesitas planificar el recorrido.'
      },
      {
        h2: 'Confirmar horario y acceso',
        paragraphs: ['La ficha del museo y la agenda municipal del feriado de mayo de 2026 publican franjas diferentes. Confirma con el museo el horario del día, el último ingreso y las condiciones de entrada para la exposición elegida. El teléfono publicado es (07) 413 4900, ext. 1960.']
      },
      {
        h2: 'Qué hacer antes o después de la exposición',
        paragraphs: ['Si tienes poco tiempo, elige una exposición y deja la plaza de San Sebastián como pausa al salir. Para enlazar con la Plaza San Francisco, vuelve hacia el centro por Mariscal Sucre y consulta el giro hacia Presidente Córdova por Padre Aguirre.']
      }
    ],
    faqs: [
      { q: '¿Dónde queda el Museo de Arte Moderno?', a: 'En Mariscal Sucre 15-27 y Coronel Talbot, en el barrio San Sebastián.' },
      { q: '¿Dónde consulto qué se expone?', a: 'Revisa la agenda de Cultura Cuenca y confirma con el museo las fechas de la muestra que te interesa.' },
      { q: '¿Puedo combinar el museo con el Parque Calderón?', a: 'Sí. Mariscal Sucre enlaza el sector de San Sebastián con la plaza del Parque Calderón.' }
    ],
    related: ['cerca/plaza-san-francisco', MUSEUM_ROUTES.remigio.es, 'cerca/catedral-nueva'],
    sources: ['modern', 'cultureCalendar', 'holidayAgenda'],
    mapsQuery: 'Museo Municipal de Arte Moderno, Sucre 15-27 y Coronel Talbot, Cuenca, Ecuador',
    placeName: 'Museo Municipal de Arte Moderno de Cuenca',
    placeDesc: 'Museo municipal de arte moderno y contemporáneo en la antigua Casa de la Temperancia, en San Sebastián.'
  }
];

export const museumTopicsEn: TopicContent[] = [
  {
    slug: MUSEUM_ROUTES.remigio.en,
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Remigio Crespo Toral Museum',
    card: 'A historic house museum on Calle Larga, above the Tomebamba River.',
    title: 'Remigio Crespo Toral Museum | Visiting from Parque Calderón',
    description: 'Walk from Parque Calderón to the Remigio Crespo Toral Museum in Cuenca, find its Calle Larga entrance and plan an optional riverside walk.',
    h1: 'Visiting the Remigio Crespo Toral Museum',
    lead: 'Set in a historic house above the Tomebamba River, this museum explores Cuenca’s past through its collections. Walk there through the old town from Parque Calderón and leave the riverside walk for afterwards.',
    sections: [
      {
        h2: 'Inside the house museum',
        paragraphs: ['The municipal collection includes paintings, sculpture, furniture and archaeological objects. The museum also holds the Historical Archive, including Cuenca’s earliest council record books. Check the exhibition schedule for what is on display and contact the museum separately if you want to consult the archive.']
      },
      {
        h2: 'Finding the Calle Larga entrance',
        paragraphs: ['Leave Parque Calderón on the Old Cathedral side. Follow Luis Cordero south to Calle Larga and turn left towards Presidente Borrero. Look for Calle Larga 7-27. When setting a walking route, use the Calle Larga entrance as the destination.'],
        note: 'If you need step-free entry or access to a particular floor, ask the museum about the Calle Larga entrance and the route inside before leaving.'
      },
      {
        h2: 'Checking hours and admission',
        paragraphs: ['Cuenca’s city culture office lists 09:00–16:45 on weekdays and 09:00–17:00 on weekends and public holidays. Ask the museum about last admission and entry charges, particularly if you plan to arrive late or visit on a holiday.']
      },
      {
        h2: 'Adding the Barranco and the river',
        paragraphs: ['For a short visit, head back along Calle Larga after the museum. If you want to reach the Tomebamba, treat the river walk as a separate leg. Check where you can descend and return to street level, especially in rain or if you need to avoid stairs.']
      }
    ],
    faqs: [
      { q: 'Which street is the museum entrance on?', a: 'The city culture office lists Calle Larga 7-27, by Presidente Borrero.' },
      { q: 'Can I consult the Historical Archive during my visit?', a: 'Ask the museum about its research procedure and what documents are available before you go.' },
      { q: 'Do I need to go down to the river to get there?', a: 'You can reach the museum from Parque Calderón via Luis Cordero and Calle Larga, above the river.' }
    ],
    related: [MUSEUM_ROUTES.modern.en, 'cerca/museo-de-las-conceptas', 'cerca/catedral-vieja'],
    sources: ['remigio', 'holidayAgenda'],
    mapsQuery: 'Museo Municipal Remigio Crespo Toral, Calle Larga 7-27, Cuenca, Ecuador',
    placeName: 'Museo Municipal Remigio Crespo Toral',
    placeDesc: 'Municipal house museum on Calle Larga, above Cuenca’s Tomebamba River.'
  },
  {
    slug: MUSEUM_ROUTES.modern.en,
    group: 'cerca',
    priority: 'P1',
    navTitle: 'Municipal Museum of Modern Art',
    card: 'Modern and contemporary art in the former Casa de la Temperancia in San Sebastián.',
    title: 'Cuenca Museum of Modern Art | Visiting San Sebastián',
    description: 'Walk from Parque Calderón to Cuenca’s Municipal Museum of Modern Art, find the entrance in San Sebastián and check what is on before visiting.',
    h1: 'Visiting Cuenca’s Municipal Museum of Modern Art',
    lead: 'Cuenca’s Municipal Museum of Modern Art occupies the former Casa de la Temperancia in San Sebastián. From Parque Calderón, follow Mariscal Sucre to the museum and the neighbourhood square.',
    sections: [
      {
        h2: 'Exhibitions and collections',
        paragraphs: ['Check the exhibition calendar if you are coming for a particular artist or artwork. The museum collects twentieth- and twenty-first-century paintings, prints, sculpture, photography and textiles. Its programme also includes contemporary exhibitions and learning activities.']
      },
      {
        h2: 'Walking to San Sebastián along Mariscal Sucre',
        paragraphs: ['From the New Cathedral side of Parque Calderón, follow Mariscal Sucre west to Coronel Talbot. The museum lists Sucre 15-27 and Coronel Talbot as its address. Use that junction to orient yourself at San Sebastián square.'],
        note: 'Ask the museum about step-free entry and movement between exhibition rooms if you need to plan an accessible visit.'
      },
      {
        h2: 'Confirming hours and admission',
        paragraphs: ['The museum listing and the city’s May 2026 holiday programme give different hours. Contact the museum for opening and last admission on your date and for any entry conditions for the exhibition you want to see. The listed phone number is (07) 413 4900, ext. 1960.']
      },
      {
        h2: 'Pairing the exhibition with a square',
        paragraphs: ['If you are short on time, choose an exhibition and leave San Sebastián square for a break afterwards. To continue to San Francisco Square, follow Mariscal Sucre back towards the centre and use Padre Aguirre to reach Presidente Córdova.']
      }
    ],
    faqs: [
      { q: 'Where is Cuenca’s Museum of Modern Art?', a: 'It is in San Sebastián, at Mariscal Sucre 15-27 and Coronel Talbot.' },
      { q: 'Where can I check what is on?', a: 'Consult the Cuenca culture calendar and confirm your exhibition dates with the museum.' },
      { q: 'Can I visit the museum and Parque Calderón on the same walk?', a: 'Yes. Mariscal Sucre connects the San Sebastián area with Parque Calderón.' }
    ],
    related: [MUSEUM_ROUTES.remigio.en, 'cerca/plaza-san-francisco', 'cerca/catedral-nueva'],
    sources: ['modern', 'cultureCalendar', 'holidayAgenda'],
    mapsQuery: 'Museo Municipal de Arte Moderno, Sucre 15-27 y Coronel Talbot, Cuenca, Ecuador',
    placeName: 'Museo Municipal de Arte Moderno de Cuenca',
    placeDesc: 'Municipal museum of modern and contemporary art in the former Casa de la Temperancia, San Sebastián.'
  }
];
