export interface FaceReport {
  id: string;
  proyectoId: string;
  caraId: string;
  fecha: string;
  supervisor: string;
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

export const faceReports: FaceReport[] = [
  {
    id: '1',
    proyectoId: '1',
    caraId: '1',
    fecha: '15/08/2025',
    supervisor: 'Carlos Mendoza',
    m2Pintados: 120,
    clima: 'Soleado',
    materiales: [
      { item: 'Vinilo Acrílico Premium', qty: 15, unidad: 'Galón', costo: 85000 },
      { item: 'Rodillo 9"', qty: 2, unidad: 'Unidad', costo: 12000 }
    ],
    notas: 'Avance normal en fachada principal. Sin inconvenientes.',
    fotos: ['reporte-1-1.jpg', 'reporte-1-2.jpg']
  },
  {
    id: '2',
    proyectoId: '1',
    caraId: '2',
    fecha: '16/08/2025',
    supervisor: 'Carlos Mendoza',
    m2Pintados: 85,
    clima: 'Nublado',
    materiales: [
      { item: 'Vinilo Acrílico Premium', qty: 10, unidad: 'Galón', costo: 85000 },
      { item: 'Brocha 4"', qty: 3, unidad: 'Unidad', costo: 8500 }
    ],
    notas: 'Trabajo en fachada lateral derecha. Clima favorable.',
    fotos: ['reporte-2-1.jpg']
  },
  {
    id: '3',
    proyectoId: '1',
    caraId: '3',
    fecha: '17/08/2025',
    supervisor: 'Carlos Mendoza',
    m2Pintados: 95,
    clima: 'Lluvia ligera',
    materiales: [
      { item: 'Vinilo Acrílico Premium', qty: 12, unidad: 'Galón', costo: 85000 },
      { item: 'Sellador', qty: 5, unidad: 'Galón', costo: 45000 }
    ],
    notas: 'Trabajo suspendido por lluvia a las 3:00 PM en fachada posterior.',
    fotos: ['reporte-3-1.jpg']
  }
];