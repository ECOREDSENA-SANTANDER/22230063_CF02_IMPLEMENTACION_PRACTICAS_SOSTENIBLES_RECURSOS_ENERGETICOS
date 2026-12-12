export default {
  global: {
    Name: 'Acciones y estrategias de eficiencia energética',
    Description:
      'La gestión energética permite optimizar sistemas de fuerza motriz, iluminación y climatización mediante estrategias de intervención técnica. A través de fundamentos de auditoría, se establecen líneas base para identificar ahorros y desarrollar propuestas de valor sostenibles. Estas acciones se validan mediante análisis de viabilidad financiera (VAN y TIR) y protocolos de seguimiento, garantizando proyectos rentables que reducen el impacto ambiental.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Fundamentos de la auditoría y gestión',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Estrategias de intervención por uso final',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Viabilidad, seguimiento y propuesta de valor',
        desarrolloContenidos: true,
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/22230063_CF02_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Auditoría energética',
      significado:
        'Examen sistemático de las instalaciones y el consumo de energía de una entidad para identificar oportunidades de mejora, ahorro de costos y reducción de impacto ambiental.',
    },
    {
      termino: 'Línea base',
      significado:
        'Perfil de consumo energético histórico de referencia, ajustado por variables operacionales y climáticas (normalizado), que se utiliza para cuantificar el ahorro después de una intervención.',
    },
    {
      termino: 'Variador de frecuencia',
      significado:
        'Dispositivo electrónico que permite variar la velocidad de rotación de un motor eléctrico controlando la frecuencia y tensión de la energía suministrada. Es una acción de eficiencia energética que genera ahorros significativos.',
    },
    {
      termino: 'Gestión de la demanda',
      significado:
        'Estrategia coordinada para influir en el perfil de consumo del usuario final, buscando trasladar la carga de las horas pico (caras) a las horas valle (baratas).',
    },
    {
      termino: 'Periodo de recuperación',
      significado:
        'Indicador financiero que mide el tiempo, generalmente en años, necesario para que los ahorros de costos acumulados igualen la inversión inicial del proyecto.',
    },
    {
      termino: 'Valor actual neto',
      significado:
        'Indicador financiero que calcula la riqueza neta generada por un proyecto, descontando todos los flujos de caja futuros a su valor presente. Un VAN positivo indica rentabilidad.',
    },
    {
      termino: 'Tasa interna de retorno',
      significado:
        'Indicador financiero que expresa la rentabilidad de un proyecto como un porcentaje. Es la tasa de descuento que hace que el VAN sea igual a cero. Se acepta el proyecto si la TIR es mayor que la TMAR.',
    },
    {
      termino: 'Medición y verificación',
      significado:
        'Conjunto de prácticas y procedimientos para cuantificar y certificar los ahorros reales logrados por una Medida de Ahorro Energético (MAE).',
    },
    {
      termino: 'Protocolo IPMVP',
      significado:
        'Estándar internacional para la medición y verificación que establece métodos rigurosos y transparentes para el cálculo, la medicición y el reporte de los ahorros de energía.',
    },
    {
      termino: 'Reglamento técnico de etiquetado',
      significado:
        'Reglamento colombiano que exige a los comercializadores incluir la etiqueta de eficiencia energética en ciertos productos de consumo, indicando su desempeño y clasificación (A, B, C).',
    },
    {
      termino: 'Límite mínimo de eficiencia energética',
      significado:
        'Estándares mínimos de eficiencia que un equipo debe cumplir obligatoriamente para poder ser comercializado en Colombia, de acuerdo con el RETIQ.',
    },
  ],
  referencias: [
    {
      referencia:
        'Comisión de Regulación de Energía y Gas. (2020). Estructura tarifaria del servicio de energía eléctrica (Resolución CREG 015 de 2018 y sus modificaciones).',
      link: '',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (2021). Ley 2099 de 2021: Por medio de la cual se dictan disposiciones para la transición energética, la dinamización del mercado energético, la reactivación económica del país y se dictan otras disposiciones. Diario Oficial No. 51.738.',
      link: '',
    },
    {
      referencia:
        'Departamento Nacional de Planeación. (2022). Plan Nacional de Desarrollo 2022–2026: Colombia potencia mundial de la vida (capítulo sobre transición energética).',
      link: '',
    },
    {
      referencia:
        'Ellen MacArthur Foundation. (2017). Towards a circular economy: A business case for energy efficiency.',
      link: '',
    },
    {
      referencia:
        'Gómez Inguanzo, J. M. (2018). La línea base y su importancia en la ISO 50001. SinCeODos.',
      link: '',
    },
    {
      referencia:
        'IPS Ingenieros. (2020). Aislamiento térmico: 2 tips para implementarlo.',
      link: '',
    },
    {
      referencia:
        'Nie, S. (2024). The difference between IE1, IE2, IE3, and IE4 motors. LUPMOTORS.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Minas y Energía. (2016, 1 de junio). Respuesta a comentarios del proyecto de modificación del RETIQ.',
      link: '',
    },
    {
      referencia:
        'Naciones Unidas. (1987). Informe de la Comisión Mundial sobre Medio Ambiente y Desarrollo: Nuestro futuro común (Informe Brundtland). Asamblea General de las Naciones Unidas.',
      link: '',
    },
    {
      referencia:
        'NIVIHE Motores y Accionamientos. (s.f.). Variador de frecuencia SINAMICS V20 Siemens. Motores Eléctricos.',
      link: '',
    },
    {
      referencia:
        'Tellez, S., & Duarte, O. (2016). Gestión de la Demanda en Redes Eléctricas Inteligentes: Revisión y Futuras Estrategias. RECIEEE Programa Estratégico Nacional de Gestión Integral de Energía, 1-7.',
      link: '',
    },
    {
      referencia:
        'WEG. (s.f.). Banco de condensadores trifásico con protección BCWP.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Edison Eduardo Mantilla Cuadros',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Gianmarco Serrano Cabarcas',
          cargo: 'Experto temático',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Laura Paola Gelvez Manosalva',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Yazmin Rocio Figueroa Pacheco',
          cargo: 'Diseñadora de contenidos',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Pedro Alonso Bolivar González',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'María Alejandra Vera Briceño',
          cargo: 'Animadora y productora audiovisual',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Erika Daniela Manrique Rueda',
          cargo: 'Validadora de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Sandra Liliana Cristancho Cruz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
