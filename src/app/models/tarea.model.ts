export type EstadoTarea = 'todo' | 'doing' | 'done';

export interface Tarea {
  id: number;
  texto: string;
  estado: EstadoTarea;
}
