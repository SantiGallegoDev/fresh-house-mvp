export interface User {
  id: string;
  nombre: string;
  rol: 'Administrador' | 'Supervisor';
  email: string;
}

export const users: User[] = [
  {
    id: '1',
    nombre: 'Santiago Gallego Gil',
    rol: 'Administrador',
    email: 'santiago@freshouse.com'
  },
  {
    id: '2',
    nombre: 'Patricia Morales',
    rol: 'Administrador',
    email: 'patricia@freshouse.com'
  },
  {
    id: '3',
    nombre: 'Carlos Mendoza',
    rol: 'Supervisor',
    email: 'carlos.mendoza@freshouse.com'
  },
  {
    id: '4',
    nombre: 'Ana García',
    rol: 'Supervisor',
    email: 'ana.garcia@freshouse.com'
  },
  {
    id: '5',
    nombre: 'Luis Rodríguez',
    rol: 'Supervisor',
    email: 'luis.rodriguez@freshouse.com'
  },
  {
    id: '6',
    nombre: 'María Fernández',
    rol: 'Supervisor',
    email: 'maria.fernandez@freshouse.com'
  }
];