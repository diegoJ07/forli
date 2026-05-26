/* linea.js — Premium Industrial Line Detail Page Renderer
 * Reads ?line=X, groups PRODUCTS[] by line, builds 7 sections dynamically.
 * Reuses: .tech-table, .table-wrap, .mono-cell, .badge-*, .btn-pry, .container
 */
(function () {
  'use strict';

  var pageContent = document.getElementById('line-page-content');
  if (!pageContent) return;
  if (typeof PRODUCTS === 'undefined') { window.location.href = 'productos.html'; return; }

  /* ── Division metadata ── */
  var DIV_META = {
    metalicos: { label: 'Gabinetes Met\u00e1licos', light: false },
    plasticos:  { label: 'Gabinetes Pl\u00e1sticos',  light: true  },
    racks:      { label: 'Racks y Armarios',     light: false }
  };

  /* ── Comprehensive line metadata ── */
  var LINE_META = {

    estanco: {
      label: 'L\u00ednea F60 Estanco', divLabel: 'GABINETES MET\u00c1LICOS', divNum: '01',
      heroPara: 'Gabinetes estancos de chapa de acero laminada en fr\u00edo con tratamiento fosfatizado de 5 etapas y pintura electrost\u00e1tica epoxi-poli\u00e9ster RAL 7032. Dise\u00f1ados para distribuci\u00f3n el\u00e9ctrica industrial en ambientes de alta exigencia mec\u00e1nica y ambiental.',
      certs: ['IEC 62208', 'IEC 60529', 'IP65', 'IK08', 'IRAM', 'RAL 7032'],
      features: [
        { icon: 'seal',   title: 'Junta Neopreno Inyectado',  desc: 'Burlete perimetral inyectado sobre el marco. Garantiza estanqueidad IP65 en todas las medidas de la l\u00ednea.' },
        { icon: 'lock',   title: 'Cerradura Multipunto',       desc: 'Cierre con llave triangular est\u00e1ndar. Mantiene la hermeticidad de la junta en todo su per\u00edmetro.' },
        { icon: 'plate',  title: 'Placa Lateral Desmontable',  desc: 'Facilita el ingreso de cables y la instalaci\u00f3n del equipamiento sin necesidad de herramientas especiales.' },
        { icon: 'hinge',  title: 'Bisagra Met\u00e1lica Oculta',    desc: 'Bisagra de acero integrada al cuerpo. No altera el nivel de protecci\u00f3n IP al estar completamente oculta.' },
        { icon: 'coat',   title: 'Pintura Electrost\u00e1tica',    desc: 'Recubrimiento epoxi-poli\u00e9ster RAL 7032 texturado aplicado en polvo. Alta resistencia a la corrosi\u00f3n.' },
        { icon: 'steel',  title: 'Chapa Acero 1.25 mm',        desc: 'Acero laminado en fr\u00edo con tratamiento fosfatizado de 5 etapas. Rigidez estructural para instalaci\u00f3n en columna.' }
      ],
      accessories: [
        { name: 'Riel DIN 35 mm \u2014 2 m',  code: 'ACC-DIN-35-2M' },
        { name: 'Placa de Montaje',         code: 'ACC-PLM-F60'   },
        { name: 'Prensaestopas M20',         code: 'ACC-PE-M20'    },
        { name: 'Ventilador 230 V',          code: 'ACC-FAN-230'   },
        { name: 'Cerradura Triangular',      code: 'ACC-LOCK-TRI'  },
        { name: 'Kit Separador Interno',     code: 'ACC-SEP-KIT'   }
      ],
      ctaTitle: '\u00bfNecesit\u00e1s un modelo fuera de cat\u00e1logo?',
      ctaText: 'Fabricamos medidas especiales bajo pedido con los mismos est\u00e1ndares de calidad IEC. Consulte con nuestro equipo t\u00e9cnico para dise\u00f1ar la soluci\u00f3n que su proyecto requiere.'
    },

    forark: {
      label: 'L\u00ednea Forark', divLabel: 'GABINETES MET\u00c1LICOS', divNum: '02',
      heroPara: 'Gabinetes con frentes abulonados individuales intercambiables para tableros de mando. Sistema modular que permite configurar la distribuci\u00f3n de bocas DIN por fila seg\u00fan el proyecto. Norma IEC 62208, protecci\u00f3n IP65.',
      certs: ['IEC 62208', 'IP65', 'IK08', 'IRAM', 'RAL 7032'],
      features: [
        { icon: 'module', title: 'Frentes Intercambiables',    desc: 'Cada fila tiene su propio frente abulonado. Permite reemplazar o reconfigurar filas sin desmontar todo el tablero.' },
        { icon: 'din',    title: '72 Bocas DIN (3\u00d724)',      desc: 'Capacidad m\u00e1xima de 72 bocas en 3 filas de 24, con paso est\u00e1ndar entre filas de 150 mm.' },
        { icon: 'seal',   title: 'IP65 Certificado',           desc: 'Burlete de neopreno inyectado en todo el per\u00edmetro. Protecci\u00f3n IP65 incluso con los frentes instalados.' },
        { icon: 'lock',   title: 'Cerradura Multipunto',       desc: 'Sistema de cierre con llave triangular compatible con toda la familia F60 FORLI.' },
        { icon: 'coat',   title: 'RAL 7032 Texturado',         desc: 'Pintura epoxi-poli\u00e9ster en polvo. Misma calidad de acabado que toda la familia F60 FORLI.' },
        { icon: 'steel',  title: 'Estructura Reforzada',       desc: 'Chapa 1.4 mm en zonas cr\u00edticas. Apto para tableros de distribuci\u00f3n principal en instalaciones industriales.' }
      ],
      accessories: [
        { name: 'Frente DIN Adicional',  code: 'ACC-FRN-DIN'  },
        { name: 'Riel DIN 35 mm \u2014 2 m', code: 'ACC-DIN-35-2M' },
        { name: 'Separador de Filas',    code: 'ACC-SEP-FRK'  },
        { name: 'Prensaestopas M20',      code: 'ACC-PE-M20'   },
        { name: 'Cerradura Triangular',   code: 'ACC-LOCK-TRI' },
        { name: 'Placa Ciega Modular',    code: 'ACC-PLG-MOD'  }
      ],
      ctaTitle: '\u00bfNecesit\u00e1s una capacidad personalizada?',
      ctaText: 'Dise\u00f1amos configuraciones Forark especiales para proyectos de gran escala. Consulte con nuestro equipo de ingenier\u00eda.'
    },

    din: {
      label: 'L\u00ednea F60 DIN', divLabel: 'GABINETES MET\u00c1LICOS', divNum: '03',
      heroPara: 'Gabinetes F60 con frente calado que permite operar interruptores sin abrir la puerta principal. Distribuci\u00f3n en 3 filas de 12 bocas. Norma IEC 62208, protecci\u00f3n IP65.',
      certs: ['IEC 62208', 'IP65', 'IK08', 'IRAM', 'RAL 7032'],
      features: [
        { icon: 'din',    title: 'Frente Calado DIN',         desc: 'Panel frontal con cortes calibrados para acceso directo a interruptores sin comprometer el nivel IP del cuerpo.' },
        { icon: 'module', title: '36 Bocas (3\u00d712)',          desc: 'Configuraci\u00f3n de 36 bocas en 3 filas de 12. Ideal para tableros secundarios de distribuci\u00f3n industrial.' },
        { icon: 'seal',   title: 'IP65 en Cuerpo',            desc: 'El cuerpo mantiene IP65. El acceso frontal calado no reduce la protecci\u00f3n del equipamiento instalado.' },
        { icon: 'lock',   title: 'Cerradura de Seguridad',    desc: 'Cierre con llave triangular est\u00e1ndar. Acceso controlado a las zonas de maniobra del tablero.' },
        { icon: 'coat',   title: 'RAL 7032 Texturado',        desc: 'Acabado epoxi-poli\u00e9ster consistente con toda la familia F60.' },
        { icon: 'steel',  title: 'Chapa Acero 1.25 mm',       desc: 'Base estructural compatible con toda la familia F60. Accesorios intercambiables entre las tres l\u00edneas.' }
      ],
      accessories: [
        { name: 'Riel DIN 35 mm \u2014 2 m',    code: 'ACC-DIN-35-2M'  },
        { name: 'Interruptor Diferencial 2P', code: 'ACC-ID-2P'      },
        { name: 'Termomag\u00e9tico 16 A',        code: 'ACC-ITM-16'     },
        { name: 'Prensaestopas M20',           code: 'ACC-PE-M20'     },
        { name: 'Cerradura Triangular',        code: 'ACC-LOCK-TRI'   },
        { name: 'Bornera Riel DIN 10 A',       code: 'ACC-BOR-10A'    }
      ],
      ctaTitle: '\u00bfNecesit\u00e1s mayor capacidad de bocas?',
      ctaText: 'Fabricamos configuraciones DIN personalizadas para proyectos de tableros de distribuci\u00f3n industriales y residenciales de gran escala.'
    },

    praga: {
      label: 'L\u00ednea Praga', divLabel: 'GABINETES PL\u00c1STICOS', divNum: '04',
      heroPara: 'Cajas pl\u00e1sticas para tableros domiciliarios e industriales ligeros. Cuerpo ABS blanco de alto impacto con tapa de policarbonato UV. Riel DIN met\u00e1lico incluido en todas las medidas.',
      certs: ['IEC 60670', 'IRAM 2462', 'IP40', 'UV Protection', 'RoHS'],
      features: [
        { icon: 'abs',    title: 'ABS Alto Impacto',           desc: 'Cuerpo fabricado en ABS blanco de alta resistencia al impacto. Apto para montaje en superficies en ambientes residenciales.' },
        { icon: 'tapa',   title: 'Tapa Policarbonato UV',      desc: 'Tapa transparente de PC con inhibidor UV. Permite visualizar el estado de los interruptores sin abrir la caja.' },
        { icon: 'din',    title: 'Riel DIN Incluido',          desc: 'Riel DIN met\u00e1lico de acero incluido en todas las versiones. No requiere compra adicional para la instalaci\u00f3n.' },
        { icon: 'module', title: 'Superficie y Embutir',       desc: 'Disponible en modelos superficie (S) y embutir (E). El mismo riel DIN compatible con ambas versiones.' },
        { icon: 'design', title: 'Versi\u00f3n Design Negro',      desc: 'Acabado negro mate para proyectos residenciales de alta gama. Misma construcci\u00f3n y riel DIN incluido.' },
        { icon: 'breaker','title': 'Hasta 36 Bocas DIN',       desc: 'Desde 12 hasta 36 bocas para adaptarse a la demanda del proyecto. Amplitud para protecciones y automatizaciones.' }
      ],
      accessories: [
        { name: 'Riel DIN Extra 35 mm', code: 'ACC-DIN-35-1M'  },
        { name: 'Tapa PC Adicional',     code: 'ACC-TAPA-PC'    },
        { name: 'Bornera 10 A',          code: 'ACC-BOR-10A'    },
        { name: 'Marco Embutir',         code: 'ACC-MRC-EMB'    },
        { name: 'Tapa Ciega Modular',    code: 'ACC-TAPA-PRA'   },
        { name: 'Torniller\u00eda de Montaje', code: 'ACC-TORN-S4' }
      ],
      ctaTitle: '\u00bfBusc\u00e1s un modelo en medida especial?',
      ctaText: 'Disponemos de medidas fuera de cat\u00e1logo y acabados especiales para proyectos residenciales y comerciales. Consulte disponibilidad y tiempos de entrega.'
    },

    boston: {
      label: 'L\u00ednea Boston', divLabel: 'GABINETES PL\u00c1STICOS', divNum: '05',
      heroPara: 'Cajas pl\u00e1sticas de derivaci\u00f3n estancas con sellado herm\u00e9tico IP65. Fabricadas en ABS con alta resistencia qu\u00edmica y clim\u00e1tica. Aptas para exterior e instalaciones en ambientes agresivos.',
      certs: ['IP65', 'IEC 60670', 'IRAM', 'UV Protection', 'RoHS'],
      features: [
        { icon: 'seal',     title: 'Sellado Herm\u00e9tico IP65',   desc: 'Junta de silicona perimetral que garantiza IP65 en ambas medidas. Apta para exterior e instalaciones en ambientes h\u00famedos.' },
        { icon: 'abs',      title: 'ABS Alta Resistencia',       desc: 'Pl\u00e1stico ABS con alta resistencia a agentes qu\u00edmicos y temperaturas extremas. No se oxida ni se corroe.' },
        { icon: 'uv',       title: 'Resistencia UV',             desc: 'Material con inhibidor UV incorporado. Mantiene el color y propiedades mec\u00e1nicas bajo exposici\u00f3n solar continua.' },
        { icon: 'knockout', title: 'Knockouts Laterales',        desc: 'Entradas laterales troqueladas para ingreso de cables con prensaestopas. Compatibles con M16 y M20.' },
        { icon: 'temp',     title: '-25\u00b0C a +60\u00b0C',           desc: 'Rango de temperatura que permite uso en ambientes industriales, frigor\u00edficos y exteriores en climas extremos.' },
        { icon: 'plate',    title: 'Plato de Montaje Incluido',  desc: 'Plato interno de montaje incluido. Permite instalar rieles DIN, borneras y equipamiento de automatizaci\u00f3n.' }
      ],
      accessories: [
        { name: 'Prensaestopas M16',       code: 'ACC-PE-M16'      },
        { name: 'Prensaestopas M20',        code: 'ACC-PE-M20'      },
        { name: 'Riel DIN 35 mm \u2014 0.5 m', code: 'ACC-DIN-35-0.5M' },
        { name: 'Junta de Repuesto',        code: 'ACC-JNT-BOS'     },
        { name: 'Plato DIN Interior',       code: 'ACC-PLT-BOS'     },
        { name: 'Torniller\u00eda Inox',        code: 'ACC-TORN-IX'     }
      ],
      ctaTitle: '\u00bfNecesit\u00e1s una medida personalizada?',
      ctaText: 'Fabricamos cajas Boston en dimensiones especiales para proyectos de automatizaci\u00f3n y derivaciones en ambientes industriales.'
    },

    toledo: {
      label: 'L\u00ednea Toledo PRFV', divLabel: 'GABINETES PL\u00c1STICOS', divNum: '06',
      heroPara: 'Tableros de poli\u00e9ster reforzado con fibra de vidrio (PRFV). Material no corrosivo, resistente a UV y agentes qu\u00edmicos agresivos. Para industria qu\u00edmica, alimentaria, marina y exterior permanente.',
      certs: ['IP65', 'IEC 62208', 'IRAM', 'UV Superior', 'Halogen Free'],
      features: [
        { icon: 'fiberglass', title: 'PRFV \u2014 Fibra de Vidrio',       desc: 'Poli\u00e9ster reforzado con fibra de vidrio. No se oxida, no conduce electricidad. Ideal para alta humedad y agentes qu\u00edmicos.' },
        { icon: 'seal',       title: 'IP65 Certificado',              desc: 'Sellado perimetral con junta de silicona de doble labio. Protecci\u00f3n contra agua a presi\u00f3n en cualquier orientaci\u00f3n.' },
        { icon: 'uv',         title: 'Resistencia UV Superior',       desc: 'Material con pigmentaci\u00f3n y aditivos UV. Mantiene propiedades mec\u00e1nicas y color bajo exposici\u00f3n solar directa por a\u00f1os.' },
        { icon: 'lock',       title: 'Cerradura Met\u00e1lica \u00bc Vuelta',  desc: 'Cierre met\u00e1lico de cuarto de vuelta con llave. Compatible con cerraduras de la l\u00ednea F60 met\u00e1lica.' },
        { icon: 'plate',      title: 'Bandeja Met\u00e1lica Incluida',     desc: 'Bandeja de montaje met\u00e1lica incluida. Permite instalar rieles DIN sin perforar el cuerpo de fibra.' },
        { icon: 'temp',       title: '-40\u00b0C a +70\u00b0C',               desc: 'Rango extendido. Apto para zonas de fr\u00edo extremo, industria alimentaria y ambientes salinos.' }
      ],
      accessories: [
        { name: 'Prensaestopas Nylon M20',  code: 'ACC-PE-NY-M20' },
        { name: 'Prensaestopas Nylon M25',  code: 'ACC-PE-NY-M25' },
        { name: 'Bandeja DIN Adicional',     code: 'ACC-BND-TOL'   },
        { name: 'Cerradura \u00bc Vuelta Inox',  code: 'ACC-LOCK-IX'   },
        { name: 'Soporte Mural Inox',        code: 'ACC-SOP-IX'    },
        { name: 'Junta de Repuesto PRFV',    code: 'ACC-JNT-TOL'   }
      ],
      ctaTitle: '\u00bfProyecto en ambiente agresivo o marino?',
      ctaText: 'Toledo PRFV est\u00e1 disponible en configuraciones especiales con sellados reforzados y accesorios de acero inoxidable para ambientes marinos y qu\u00edmicos.'
    },

    viena: {
      label: 'L\u00ednea Viena', divLabel: 'GABINETES PL\u00c1STICOS', divNum: '07',
      heroPara: 'Cajas de embutir para instalaciones el\u00e9ctricas internas. Fabricadas en pl\u00e1stico mejorador de impacto conforme a IRAM 2346. Aptas para construcci\u00f3n tradicional y sistemas en seco.',
      certs: ['IRAM 2346', 'IRAM 2462', 'IP20', 'RoHS', 'Halogen Free'],
      features: [
        { icon: 'abs',    title: 'Pl\u00e1stico Mejorador de Impacto', desc: 'Alta resistencia al impacto para el proceso de embutido en paredes de mamposteria y durlock.' },
        { icon: 'iram',   title: 'Norma IRAM 2346',               desc: 'Certificaci\u00f3n IRAM 2346. Compatibilidad garantizada con mecanismos e instalaci\u00f3n el\u00e9ctrica del mercado argentino.' },
        { icon: 'build',  title: 'Construcci\u00f3n Seca y Tradicional', desc: 'Dise\u00f1ada para paredes de mamposteria y sistemas en seco (durlock/yeso). Aletas regulables de profundidad.' },
        { icon: 'module', title: 'Rectangular y Octogonal',        desc: 'Versi\u00f3n rectangular (10\u00d75) para interruptores y octogonal (9\u00d79) para luminarias y empalmes.' },
        { icon: 'plate',  title: 'Aletas Regulables',              desc: 'Aletas laterales que permiten ajustar la profundidad de embutido seg\u00fan el espesor de la pared.' },
        { icon: 'bulk',   title: 'Bultos de 120 Unidades',         desc: 'Disponible en bultos para obras. Precio mayorista para instaladores y constructoras.' }
      ],
      accessories: [
        { name: 'Tornillo de Fijaci\u00f3n', code: 'ACC-TORN-S6'  },
        { name: 'Marco Exterior ABS',     code: 'ACC-MRC-VIE'  },
        { name: 'Tap\u00f3n Ciego',          code: 'ACC-TPN-VIE'  },
        { name: 'Extensi\u00f3n Embutir',     code: 'ACC-EXT-EMB'  },
        { name: 'Grapa de Fijaci\u00f3n',     code: 'ACC-GRP-VIE'  },
        { name: 'Caja Octogonal Ext.',    code: 'ACC-OCT-EXT'  }
      ],
      ctaTitle: '\u00bfNecesit\u00e1s grandes vol\u00famenes para obra?',
      ctaText: 'Disponemos de entregas en volumen para constructoras e instaladores. Consulte precios mayoristas y condiciones de entrega para su proyecto.'
    },

    haiti: {
      label: 'L\u00ednea Haiti', divLabel: 'GABINETES PL\u00c1STICOS', divNum: '08',
      heroPara: 'Cajas pl\u00e1sticas DIN de superficie con riel incorporado. Termopláastico aislante de alta resistencia para instalaciones domiciliarias e industriales ligeras.',
      certs: ['IRAM 2462', 'IEC 60670', 'IP30', 'RoHS', 'Halogen Free'],
      features: [
        { icon: 'abs',    title: 'Termopláastico Aislante',     desc: 'Material termoplástico de alta resistencia mec\u00e1nica y el\u00e9ctrica. Rigidez diel\u00e9ctrica superior a 30 kV/mm.' },
        { icon: 'din',    title: 'Riel DIN Incorporado',        desc: 'Riel DIN de acero integrado directamente en la base. No requiere instalaci\u00f3n adicional.' },
        { icon: 'module', title: 'DIN 4 Bocas y Bastidor',      desc: 'Versi\u00f3n DIN para 4 interruptores y versi\u00f3n bastidor para conexiones y empalmes.' },
        { icon: 'build',  title: 'Montaje Superficie',          desc: 'Dise\u00f1ada exclusivamente para montaje en superficie. Fijaci\u00f3n con tornillos directamente en pared o tablero.' },
        { icon: 'bulk',   title: 'Bultos de 40 Unidades',       desc: 'Embalaje de 40 unidades para instaladores y distribuidores. Precio mayorista disponible.' },
        { icon: 'breaker','title': 'Tapa Abatible',             desc: 'Tapa de acceso abatible con bisagra integrada. Acceso r\u00e1pido a interruptores sin herramientas.' }
      ],
      accessories: [
        { name: 'Termomag\u00e9tico 1P 10 A', code: 'ACC-ITM-1P-10' },
        { name: 'Diferencial 2P 25 A',    code: 'ACC-ID-2P-25'  },
        { name: 'Bornera 10 A',            code: 'ACC-BOR-10A'   },
        { name: 'Tap\u00f3n Ciego DIN',        code: 'ACC-TPN-DIN'   },
        { name: 'Peineta Fase 12P',        code: 'ACC-PEIN-12P'  },
        { name: 'Cable Tierra V-A',        code: 'ACC-CAB-TA'    }
      ],
      ctaTitle: '\u00bfNecesit\u00e1s grandes vol\u00famenes para proyecto?',
      ctaText: 'Disponemos de precios mayoristas para instaladores y distribuidores el\u00e9ctricos. Consulte nuestro precio lista vigente.'
    },

    rack: {
      label: 'Racks y Armarios', divLabel: 'RACKS Y ARMARIOS', divNum: '09',
      heroPara: 'Racks murales y de piso para networking, telecomunicaciones y automatizaci\u00f3n industrial. Est\u00e1ndar 19" EIA-310. Puertas de vidrio templado y paneles laterales desmontables. Capacidad desde 6U hasta 42U.',
      certs: ['EIA-310', '19" Standard', 'IP20', 'IEC 60297', 'RAL 9005'],
      features: [
        { icon: 'rack',   title: 'Est\u00e1ndar 19" EIA-310',         desc: 'Compatibilidad garantizada con todos los equipos de rack 19" del mercado. Rieles calibrados por f\u00e1brica.' },
        { icon: 'door',   title: 'Puerta Vidrio Templado',         desc: 'Puerta frontal de vidrio templado 4 mm. Visualizaci\u00f3n de equipos y estado de LEDs sin abrir.' },
        { icon: 'cable',  title: 'Gesti\u00f3n de Cables',              desc: 'Canales de cableado laterales y pasantes en todos los modelos. Ordenamiento prolijo del tendido.' },
        { icon: 'panel',  title: 'Paneles Desmontables',           desc: 'Paneles laterales y posterior desmontables sin herramientas. Acceso total al equipamiento instalado.' },
        { icon: 'load',   title: 'Capacidad 60\u2013200 kg',           desc: 'Desde 60 kg (mural 6U) hasta 200 kg (piso 42U). Soporta equipamiento pesado como UPS y servidores.' },
        { icon: 'steel',  title: 'Acero 1.2\u20131.5 mm RAL 9005',   desc: 'Chapa de acero con pintura en polvo RAL 9005 negro. Estructura r\u00edgida para uso continuo en centros de datos.' }
      ],
      accessories: [
        { name: 'Panel de Parcheo 1U 24P', code: 'ACC-PP-24P'  },
        { name: 'Organizador de Cables 1U', code: 'ACC-ORG-1U'  },
        { name: 'Regleta 10 Tomas 1U',      code: 'ACC-PDU-10T' },
        { name: 'Ventilador 2U 230 V',       code: 'ACC-FAN-2U'  },
        { name: 'Bandeja Fija 1U',           code: 'ACC-BND-1U'  },
        { name: 'Panel Ciego 1U',            code: 'ACC-PCG-1U'  }
      ],
      ctaTitle: '\u00bfNecesit\u00e1s un rack a medida?',
      ctaText: 'Fabricamos racks en alturas y profundidades especiales. Consulte sobre modelos climatizados, apantallados y con acceso dual para centros de datos.'
    }
  };

  /* ── Icon library (stroke-based, 20×20 viewport) ── */
  var IC = {
    seal:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>',
    lock:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>',
    plate:      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"/></svg>',
    hinge:      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" stroke-width="2"/><path stroke-linecap="round" stroke-width="2" d="M12 3v3m0 12v3M3 12h3m12 0h3M6.34 6.34l1.42 1.42M16.24 16.24l1.42 1.42M6.34 17.66l1.42-1.42M16.24 7.76l1.42-1.42"/></svg>',
    coat:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>',
    steel:      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>',
    module:     '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1" stroke-width="2"/></svg>',
    din:        '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>',
    abs:        '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0v10a1 1 0 01-.5.866l-7.5 4.33a1 1 0 01-1 0L3 17.866A1 1 0 012.5 17V7"/></svg>',
    tapa:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z"/></svg>',
    uv:         '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" stroke-width="2"/><path stroke-linecap="round" stroke-width="2" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>',
    knockout:   '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" stroke-width="2"/><circle cx="12" cy="12" r="8" stroke-width="1.5" stroke-dasharray="3 2"/></svg>',
    temp:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 9a3 3 0 116 0v4a3 3 0 11-6 0V9zm3 7v2m0 0a2 2 0 002 2m-2-2a2 2 0 01-2 2"/></svg>',
    fiberglass: '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3L3 7v10l9 4 9-4V7l-9-4zM3 7l9 4 9-4M12 11v10"/></svg>',
    iram:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>',
    build:      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>',
    bulk:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>',
    breaker:    '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
    design:     '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>',
    rack:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="2" y="3"  width="20" height="4" rx="1" stroke-width="2"/><rect x="2" y="10" width="20" height="4" rx="1" stroke-width="2"/><rect x="2" y="17" width="20" height="4" rx="1" stroke-width="2"/></svg>',
    door:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>',
    cable:      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>',
    panel:      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/></svg>',
    load:       '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>',
    deflt:      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  };

  /* ── URL param ── */
  var params = new URLSearchParams(window.location.search);
  var lineId  = params.get('line');
  if (!lineId) { window.location.href = 'productos.html'; return; }

  /* ── Line products ── */
  var lineProducts = PRODUCTS.filter(function (p) { return p.line === lineId; });
  if (!lineProducts.length) { window.location.href = 'productos.html'; return; }

  /* ── Representative product ── */
  var repProduct = lineProducts[0];
  for (var i = 0; i < lineProducts.length; i++) {
    if (lineProducts[i].image) { repProduct = lineProducts[i]; break; }
  }

  var lineMeta = LINE_META[lineId] || { label: lineId, heroPara: '', certs: [], features: [], accessories: [], ctaTitle: '', ctaText: '' };
  var divMeta  = DIV_META[repProduct.div] || DIV_META.metalicos;
  var lineName = lineMeta.label;

  /* ── Stock: best status across all variants ── */
  var sc = 'red', sl = 'Sin stock';
  lineProducts.forEach(function (p) {
    if (p.sc === 'green')                         { sc = 'green';  sl = 'Stock disponible'; }
    else if (p.sc === 'yellow' && sc !== 'green') { sc = 'yellow'; sl = 'Consultar stock';  }
  });

  /* ── Shared (non-variant) specs from representative product ── */
  var VKEYS = { 'Dimensiones': 1, 'Unidades': 1, 'Capacidad': 1 };
  var sharedSpecs = repProduct.specs.filter(function (s) { return !VKEYS[s.k]; });

  /* ── Helpers ── */
  function pImg(src, alt, mh) {
    return '<img src="' + src + '" alt="' + (alt || '') + '" style="max-width:100%;max-height:' + (mh || 200) + 'px;object-fit:contain;display:block;" loading="lazy">';
  }

  function ic(key) { return IC[key] || IC.deflt; }

  function parseDim(val) {
    var m = val && val.match(/(\d+)\D(\d+)\D(\d+)/);
    return m ? { a: m[1], w: m[2], p: m[3] } : null;
  }

  function getSpec(p, key) {
    for (var i = 0; i < p.specs.length; i++) {
      if (p.specs[i].k === key) return p.specs[i].v;
    }
    return null;
  }

  function getProt(p) {
    return getSpec(p, 'Protecci\u00f3n') || getSpec(p, 'Est\u00e1ndar') || '\u2014';
  }

  function getTipo(p) {
    var capSpec = getSpec(p, 'Capacidad');
    if (capSpec) {
      var m = capSpec.match(/^(\d+\s+\w+)/);
      if (m) return m[1];
    }
    var n = p.name.toLowerCase();
    if (n.indexOf('visor')    !== -1) return 'Con Visor';
    if (n.indexOf('embutir')  !== -1) return 'Embutir';
    if (n.indexOf('design')   !== -1 || n.indexOf('negro') !== -1) return 'Design';
    if (n.indexOf('mural')    !== -1) return 'Mural';
    if (n.indexOf('piso')     !== -1) return 'Piso';
    if (n.indexOf('bastidor') !== -1) return 'Bastidor';
    return 'Est\u00e1ndar';
  }

  /* ── SECTION 1: HERO ── */
  function buildHero() {
    var specItems = sharedSpecs.slice(0, 5).map(function (s) {
      return '<div class="lp-spec-row"><span class="lp-spec-k">' + s.k + '</span><span class="lp-spec-v">' + s.v + '</span></div>';
    });
    specItems.push('<div class="lp-spec-row"><span class="lp-spec-k">Modelos</span><span class="lp-spec-v">' + lineProducts.length + ' variante' + (lineProducts.length > 1 ? 's' : '') + '</span></div>');

    var heroImg = repProduct.image ? pImg(repProduct.image, lineName, 120) : (repProduct.svg || '');

    var icoDown = '<svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>';

    return (
      '<section class="lp-hero">' +
        '<div class="container">' +
          '<div class="lp-hero-inner">' +

            '<div class="lp-hero-main">' +
              '<nav class="lp-breadcrumb" aria-label="Ruta de navegaci\u00f3n">' +
                '<a href="index.html">Inicio</a>' +
                '<span class="lp-bc-sep" aria-hidden="true">\u203a</span>' +
                '<a href="productos.html">Productos</a>' +
                '<span class="lp-bc-sep" aria-hidden="true">\u203a</span>' +
                '<span>' + lineMeta.divLabel + '</span>' +
                '<span class="lp-bc-sep" aria-hidden="true">\u203a</span>' +
                '<span>' + lineName + '</span>' +
              '</nav>' +
              '<div class="lp-div-badge">' + lineMeta.divLabel + ' \u2014 DIVISI\u00d3N ' + lineMeta.divNum + '</div>' +
              '<h1 class="lp-hero-title">' + lineName + '</h1>' +
              '<p class="lp-hero-desc">' + lineMeta.heroPara + '</p>' +
              '<div class="lp-hero-actions">' +
                '<a href="#lp-models" class="btn-pry">Ver tabla de modelos</a>' +
                '<button class="btn-ghost-wh">' + icoDown + ' Descargar ficha t\u00e9cnica</button>' +
              '</div>' +
            '</div>' +

            '<div class="lp-hero-aside">' +
              '<div class="lp-spec-card">' +
                '<div class="lp-spec-card-title">Datos T\u00e9cnicos</div>' +
                '<div class="lp-spec-card-rows">' + specItems.join('') + '</div>' +
              '</div>' +
              (heroImg ? '<div class="lp-hero-img-wrap">' + heroImg + '</div>' : '') +
            '</div>' +

          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ── SECTION 2: CERT BAR ── */
  function buildCertBar() {
    var certs = lineMeta.certs || [];
    var items = certs.map(function (c) {
      return '<div class="lp-cert-item"><span class="lp-cert-dot"></span>' + c + '</div>';
    }).join('');
    return (
      '<div class="lp-cert-bar">' +
        '<div class="container">' +
          '<div class="lp-cert-list" aria-label="Certificaciones">' + items + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ── SECTION 3: TECHNICAL DESCRIPTION ── */
  function buildTechDesc() {
    var techImg = repProduct.image ? pImg(repProduct.image, lineName, 220) : (repProduct.svg || '');
    return (
      '<section class="lp-section lp-section--alt">' +
        '<div class="container">' +
          '<div class="lp-section-head"><h2>Descripci\u00f3n T\u00e9cnica</h2><div class="lp-section-rule"></div></div>' +
          '<div class="lp-tech-grid">' +
            '<div class="lp-tech-text"><p>' + repProduct.full + '</p></div>' +
            '<div class="lp-tech-img-box">' + techImg + '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ── SECTION 4: FEATURE BLOCKS ── */
  function buildFeatures() {
    var feats = lineMeta.features || [];
    if (!feats.length) return '';
    var cards = feats.map(function (f) {
      return (
        '<div class="lp-feature-card">' +
          '<div class="lp-feature-icon">' + ic(f.icon) + '</div>' +
          '<div class="lp-feature-title">' + f.title + '</div>' +
          '<p class="lp-feature-desc">' + f.desc + '</p>' +
        '</div>'
      );
    }).join('');
    return (
      '<section class="lp-section">' +
        '<div class="container">' +
          '<div class="lp-section-head"><h2>Caracter\u00edsticas T\u00e9cnicas</h2><div class="lp-section-rule"></div></div>' +
          '<div class="lp-features-grid">' + cards + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ── SECTION 5: TECHNICAL MODELS TABLE ── */
  function buildModelsTable() {
    var isRack = repProduct.div === 'racks';

    var thead, rows;

    if (isRack) {
      thead = '<tr><th>C\u00f3digo</th><th>Descripci\u00f3n</th><th>Unidades</th><th>Profundidad</th><th>Carga m\u00e1x.</th><th>Tipo</th><th>Estado</th><th>Ver ficha</th></tr>';
      rows = lineProducts.map(function (p) {
        return (
          '<tr>' +
            '<td class="mono-cell">' + p.code + '</td>' +
            '<td>' + p.name + '</td>' +
            '<td>' + (getSpec(p, 'Unidades') || '\u2014') + '</td>' +
            '<td>' + (getSpec(p, 'Profundidad') || '\u2014') + '</td>' +
            '<td>' + (getSpec(p, 'Carga m\u00e1x.') || '\u2014') + '</td>' +
            '<td>' + getTipo(p) + '</td>' +
            '<td><span class="badge badge-' + p.sc + '">' + p.sl + '</span></td>' +
            '<td><a href="detalle.html?code=' + encodeURIComponent(p.code) + '" class="lp-ver-link">Ver \u2192</a></td>' +
          '</tr>'
        );
      }).join('');
    } else {
      thead = '<tr><th>C\u00f3digo</th><th>Alto (mm)</th><th>Ancho (mm)</th><th>Prof. (mm)</th><th>Protecci\u00f3n</th><th>Tipo</th><th>Estado</th><th>Ver ficha</th></tr>';
      rows = lineProducts.map(function (p) {
        var dimVal = getSpec(p, 'Dimensiones');
        var dim    = parseDim(dimVal || '');
        return (
          '<tr>' +
            '<td class="mono-cell">' + p.code + '</td>' +
            '<td>' + (dim ? dim.a : '\u2014') + '</td>' +
            '<td>' + (dim ? dim.w : '\u2014') + '</td>' +
            '<td>' + (dim ? dim.p : '\u2014') + '</td>' +
            '<td>' + getProt(p) + '</td>' +
            '<td>' + getTipo(p) + '</td>' +
            '<td><span class="badge badge-' + p.sc + '">' + p.sl + '</span></td>' +
            '<td><a href="detalle.html?code=' + encodeURIComponent(p.code) + '" class="lp-ver-link">Ver \u2192</a></td>' +
          '</tr>'
        );
      }).join('');
    }

    return (
      '<section class="lp-section lp-section--alt" id="lp-models">' +
        '<div class="container">' +
          '<div class="lp-section-head"><h2>Modelos y Dimensiones Disponibles</h2><div class="lp-section-rule"></div></div>' +
          '<div class="table-wrap">' +
            '<table class="tech-table lp-tech-tbl">' +
              '<thead>' + thead + '</thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
          '<p class="lp-models-note">* Consulte disponibilidad de stock antes de realizar su pedido. Los tiempos de entrega pueden variar seg\u00fan el modelo.</p>' +
        '</div>' +
      '</section>'
    );
  }

  /* ── SECTION 6: ACCESSORIES ── */
  function buildAccessories() {
    var accs = lineMeta.accessories || [];
    if (!accs.length) return '';
    var cards = accs.map(function (a) {
      return (
        '<div class="lp-acc-card">' +
          '<div class="lp-acc-name">' + a.name + '</div>' +
          '<div class="lp-acc-code">' + a.code + '</div>' +
        '</div>'
      );
    }).join('');
    return (
      '<section class="lp-section">' +
        '<div class="container">' +
          '<div class="lp-section-head"><h2>Accesorios Compatibles</h2><div class="lp-section-rule"></div></div>' +
          '<div class="lp-acc-grid">' + cards + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ── SECTION 7: FINAL CTA ── */
  function buildCTA() {
    var icoDown = '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>';
    return (
      '<section class="lp-cta">' +
        '<div class="container">' +
          '<div class="lp-cta-inner">' +
            '<h2 class="lp-cta-title">' + (lineMeta.ctaTitle || '\u00bfNecesit\u00e1s asesoramiento t\u00e9cnico?') + '</h2>' +
            '<p class="lp-cta-text">' + (lineMeta.ctaText || 'Nuestro equipo t\u00e9cnico est\u00e1 disponible para resolver consultas sobre especificaciones, disponibilidad y proyectos especiales.') + '</p>' +
            '<div class="lp-cta-actions">' +
              '<a href="contacto.html" class="btn-pry">Consultar con un t\u00e9cnico</a>' +
              '<button class="btn-ghost-wh">' + icoDown + ' Descargar ficha t\u00e9cnica</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ── RENDER ── */
  document.title = lineName + ' \u2013 FORLI';
  pageContent.innerHTML =
    buildHero() +
    buildCertBar() +
    buildTechDesc() +
    buildFeatures() +
    buildModelsTable() +
    buildAccessories() +
    buildCTA();

}());
