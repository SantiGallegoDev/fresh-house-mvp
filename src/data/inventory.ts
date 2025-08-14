export interface InventoryItem {
  id: string;
  nombre: string;
  unidad: string;
  costoUnitario: number;
  stock: number;
  stockMinimo: number;
}

export const inventory: InventoryItem[] = [
  {
    id: '1',
    nombre: 'Vinilo Acrílico Premium',
    unidad: 'Galón',
    costoUnitario: 85000,
    stock: 25,
    stockMinimo: 30
  },
  {
    id: '2',
    nombre: 'Látex Exterior',
    unidad: 'Galón',
    costoUnitario: 65000,
    stock: 40,
    stockMinimo: 20
  },
  {
    id: '3',
    nombre: 'Esmalte Industrial',
    unidad: 'Galón',
    costoUnitario: 95000,
    stock: 8,
    stockMinimo: 15
  },
  {
    id: '4',
    nombre: 'Sellador',
    unidad: 'Galón',
    costoUnitario: 45000,
    stock: 15,
    stockMinimo: 20
  },
  {
    id: '5',
    nombre: 'Rodillo 9"',
    unidad: 'Unidad',
    costoUnitario: 12000,
    stock: 35,
    stockMinimo: 25
  },
  {
    id: '6',
    nombre: 'Brocha 4"',
    unidad: 'Unidad',
    costoUnitario: 8500,
    stock: 22,
    stockMinimo: 30
  },
  {
    id: '7',
    nombre: 'Thinner',
    unidad: 'Galón',
    costoUnitario: 18000,
    stock: 12,
    stockMinimo: 25
  },
  {
    id: '8',
    nombre: 'Lija #120',
    unidad: 'Pliego',
    costoUnitario: 2500,
    stock: 45,
    stockMinimo: 50
  },
  {
    id: '9',
    nombre: 'Masilla',
    unidad: 'Kilo',
    costoUnitario: 8000,
    stock: 18,
    stockMinimo: 30
  },
  {
    id: '10',
    nombre: 'Cinta de Enmascarar',
    unidad: 'Rollo',
    costoUnitario: 4500,
    stock: 8,
    stockMinimo: 20
  }
];