export interface Activity {
  id: string;
  proyectoId: string;
  fecha: string;
  cuadrilla: string;
  horas: number;
  m2Pintados: number;
  clima: string;
  materiales: {
    item: string;
    qty: number;
    unidad: string;
    costo: number;
  }[];
  notas: string;
  fotos: string[];
}

export const activities: Activity[] = [
  {
    id: '1',
    proyectoId: '1',
    fecha: '15/08/2025',
    cuadrilla: 'Cuadrilla A',
    horas: 8,
    m2Pintados: 120,
    clima: 'Soleado',
    materiales: [
      { item: 'Vinilo Acrílico Premium', qty: 15, unidad: 'Galón', costo: 85000 },
      { item: 'Rodillo 9"', qty: 2, unidad: 'Unidad', costo: 12000 }
    ],
    notas: 'Avance normal en fachada principal. Sin inconvenientes.',
    fotos: ['actividad-1-1.jpg', 'actividad-1-2.jpg']
  },
  {
    id: '2',
    proyectoId: '1',
    fecha: '16/08/2025',
    cuadrilla: 'Cuadrilla B',
    horas: 6,
    m2Pintados: 85,
    clima: 'Nublado',
    materiales: [
      { item: 'Vinilo Acrílico Premium', qty: 10, unidad: 'Galón', costo: 85000 },
      { item: 'Brocha 4"', qty: 3, unidad: 'Unidad', costo: 8500 }
    ],
    notas: 'Trabajo en áreas de detalle. Clima favorable.',
    fotos: ['actividad-2-1.jpg']
  },
  {
    id: '3',
    proyectoId: '1',
    fecha: '17/08/2025',
    cuadrilla: 'Cuadrilla A',
    horas: 7,
    m2Pintados: 95,
    clima: 'Lluvia ligera',
    materiales: [
      { item: 'Vinilo Acrílico Premium', qty: 12, unidad: 'Galón', costo: 85000 },
      { item: 'Sellador', qty: 5, unidad: 'Galón', costo: 45000 }
    ],
    notas: 'Trabajo suspendido por lluvia a las 3:00 PM.',
    fotos: ['actividad-3-1.jpg']
  },
  {
    id: '4',
    proyectoId: '2',
    fecha: '14/08/2025',
    cuadrilla: 'Cuadrilla C',
    horas: 8,
    m2Pintados: 140,
    clima: 'Soleado',
    materiales: [
      { item: 'Látex Exterior', qty: 18, unidad: 'Galón', costo: 65000 },
      { item: 'Rodillo 9"', qty: 1, unidad: 'Unidad', costo: 12000 }
    ],
    notas: 'Finalización de última planta. Proyecto casi terminado.',
    fotos: ['actividad-4-1.jpg', 'actividad-4-2.jpg']
  },
  {
    id: '5',
    proyectoId: '4',
    fecha: '10/08/2025',
    cuadrilla: 'Cuadrilla D',
    horas: 4,
    m2Pintados: 60,
    clima: 'Ventoso',
    materiales: [
      { item: 'Esmalte Industrial', qty: 8, unidad: 'Galón', costo: 95000 },
      { item: 'Thinner', qty: 2, unidad: 'Galón', costo: 18000 }
    ],
    notas: 'Trabajo pausado por condiciones climáticas adversas.',
    fotos: ['actividad-5-1.jpg']
  }
];