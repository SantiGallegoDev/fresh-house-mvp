export interface Project {
  id: string;
  nombre: string;
  cliente: string;
  ubicacion: string;
  fechaInicio: string;
  fechaFin: string;
  estado: 'Planificado' | 'En curso' | 'En pausa' | 'Finalizado';
  avance: number;
  presupuesto: number;
  ejecutado: number;
  supervisor: string;
  documentosDrive: string;
  fotos: string[];
  caras: ProjectFace[];
}

export interface ProjectFace {
  id: string;
  nombre: string;
  metrosCuadrados: number;
  tipoPintura: string;
  color: string;
  avance: number; // porcentaje completado
  m2Completados: number;
}

export const projects: Project[] = [
  {
    id: '1',
    nombre: 'Torre Norte',
    cliente: 'Constructora Santander',
    ubicacion: 'Bogotá, Zona Rosa',
    fechaInicio: '15/03/2025',
    fechaFin: '30/06/2025',
    estado: 'En curso',
    avance: 62,
    presupuesto: 45000000,
    ejecutado: 28000000,
    supervisor: 'Carlos Mendoza',
    documentosDrive: 'https://drive.microsoft.com/folder/torre-norte-docs',
    fotos: ['torre-norte-1.jpg', 'torre-norte-2.jpg'],
    caras: [
      {
        id: '1',
        nombre: 'Fachada Principal',
        metrosCuadrados: 800,
        tipoPintura: 'Vinilo Acrílico Premium',
        color: 'Blanco Hueso',
        avance: 75,
        m2Completados: 600
      },
      {
        id: '2',
        nombre: 'Fachada Lateral Derecha',
        metrosCuadrados: 600,
        tipoPintura: 'Vinilo Acrílico Premium',
        color: 'Blanco Hueso',
        avance: 50,
        m2Completados: 300
      },
      {
        id: '3',
        nombre: 'Fachada Posterior',
        metrosCuadrados: 700,
        tipoPintura: 'Vinilo Acrílico Premium',
        color: 'Blanco Hueso',
        avance: 60,
        m2Completados: 420
      },
      {
        id: '4',
        nombre: 'Fachada Lateral Izquierda',
        metrosCuadrados: 400,
        tipoPintura: 'Vinilo Acrílico Premium',
        color: 'Blanco Hueso',
        avance: 65,
        m2Completados: 260
      }
    ]
  },
  {
    id: '2',
    nombre: 'Edificio Central Plaza',
    cliente: 'Inmobiliaria del Sur',
    ubicacion: 'Medellín, El Poblado',
    fechaInicio: '01/02/2025',
    fechaFin: '15/05/2025',
    estado: 'En curso',
    avance: 85,
    presupuesto: 32000000,
    ejecutado: 27200000,
    supervisor: 'Ana García',
    documentosDrive: 'https://drive.microsoft.com/folder/central-plaza-docs',
    fotos: ['central-plaza-1.jpg'],
    caras: [
      {
        id: '5',
        nombre: 'Fachada Norte',
        metrosCuadrados: 900,
        tipoPintura: 'Látex Exterior',
        color: 'Gris Perla',
        avance: 90,
        m2Completados: 810
      },
      {
        id: '6',
        nombre: 'Fachada Sur',
        metrosCuadrados: 900,
        tipoPintura: 'Látex Exterior',
        color: 'Gris Perla',
        avance: 80,
        m2Completados: 720
      }
    ]
  },
  {
    id: '3',
    nombre: 'Residencias Los Pinos',
    cliente: 'Grupo Habitacional Norte',
    ubicacion: 'Cali, Ciudad Jardín',
    fechaInicio: '10/04/2025',
    fechaFin: '20/07/2025',
    estado: 'Planificado',
    avance: 0,
    presupuesto: 28500000,
    ejecutado: 0,
    supervisor: 'Luis Rodríguez',
    documentosDrive: 'https://drive.microsoft.com/folder/los-pinos-docs',
    fotos: [],
    caras: [
      {
        id: '7',
        nombre: 'Torre A - Fachada Principal',
        metrosCuadrados: 550,
        tipoPintura: 'Vinilo Acrílico',
        color: 'Beige Claro',
        avance: 0,
        m2Completados: 0
      },
      {
        id: '8',
        nombre: 'Torre B - Fachada Principal',
        metrosCuadrados: 550,
        tipoPintura: 'Vinilo Acrílico',
        color: 'Beige Claro',
        avance: 0,
        m2Completados: 0
      },
      {
        id: '9',
        nombre: 'Áreas Comunes',
        metrosCuadrados: 1100,
        tipoPintura: 'Vinilo Acrílico',
        color: 'Beige Claro',
        avance: 0,
        m2Completados: 0
      }
    ]
  },
  {
    id: '4',
    nombre: 'Centro Comercial Aurora',
    cliente: 'Aurora Inversiones',
    ubicacion: 'Barranquilla, Norte',
    fechaInicio: '05/01/2025',
    fechaFin: '25/03/2025',
    estado: 'En pausa',
    avance: 40,
    presupuesto: 55000000,
    ejecutado: 22000000,
    supervisor: 'María Fernández',
    documentosDrive: 'https://drive.microsoft.com/folder/aurora-docs',
    fotos: ['aurora-1.jpg', 'aurora-2.jpg', 'aurora-3.jpg'],
    caras: [
      {
        id: '10',
        nombre: 'Fachada Principal Mall',
        metrosCuadrados: 1200,
        tipoPintura: 'Esmalte Industrial',
        color: 'Azul Corporativo',
        avance: 45,
        m2Completados: 540
      },
      {
        id: '11',
        nombre: 'Fachada Lateral Este',
        metrosCuadrados: 800,
        tipoPintura: 'Esmalte Industrial',
        color: 'Azul Corporativo',
        avance: 35,
        m2Completados: 280
      },
      {
        id: '12',
        nombre: 'Fachada Lateral Oeste',
        metrosCuadrados: 800,
        tipoPintura: 'Esmalte Industrial',
        color: 'Azul Corporativo',
        avance: 40,
        m2Completados: 320
      },
      {
        id: '13',
        nombre: 'Área de Carga',
        metrosCuadrados: 700,
        tipoPintura: 'Esmalte Industrial',
        color: 'Gris Industrial',
        avance: 40,
        m2Completados: 280
      }
    ]
  },
  {
    id: '5',
    nombre: 'Hotel Boutique Cartagena',
    cliente: 'Hotelería Colonial',
    ubicacion: 'Cartagena, Centro Histórico',
    fechaInicio: '20/11/2024',
    fechaFin: '15/01/2025',
    estado: 'Finalizado',
    avance: 100,
    presupuesto: 38000000,
    ejecutado: 36500000,
    supervisor: 'Carlos Mendoza',
    documentosDrive: 'https://drive.microsoft.com/folder/hotel-cartagena-docs',
    fotos: ['hotel-1.jpg', 'hotel-2.jpg'],
    caras: [
      {
        id: '14',
        nombre: 'Fachada Colonial Principal',
        metrosCuadrados: 600,
        tipoPintura: 'Pintura Patrimonial',
        color: 'Amarillo Colonial',
        avance: 100,
        m2Completados: 600
      },
      {
        id: '15',
        nombre: 'Patio Interior',
        metrosCuadrados: 400,
        tipoPintura: 'Pintura Patrimonial',
        color: 'Amarillo Colonial',
        avance: 100,
        m2Completados: 400
      },
      {
        id: '16',
        nombre: 'Balcones y Detalles',
        metrosCuadrados: 500,
        tipoPintura: 'Pintura Patrimonial',
        color: 'Blanco Colonial',
        avance: 100,
        m2Completados: 500
      }
    ]
  }
];