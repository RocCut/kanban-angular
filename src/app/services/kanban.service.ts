import { Injectable, signal, computed, effect } from '@angular/core';
import { Tarea, EstadoTarea } from '../models/tarea.model';

@Injectable({ providedIn: 'root' })
export class KanbanService {
  private readonly STORAGE_KEY = 'kanban_angular_v1';

  // Estado reactivo inicializado desde localStorage
  tareas = signal<Tarea[]>(this.cargarInicial());

  // Columnas calculadas automáticamente
  porHacer = computed(() => this.tareas().filter(t => t.estado === 'todo'));
  enCurso  = computed(() => this.tareas().filter(t => t.estado === 'doing'));
  hecho    = computed(() => this.tareas().filter(t => t.estado === 'done'));

  constructor() {
    // Guarda en localStorage automáticamente cada vez que cambia 'tareas'
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tareas()));
    });
  }

  private cargarInicial(): Tarea[] {
    const guardado = localStorage.getItem(this.STORAGE_KEY);
    return guardado ? JSON.parse(guardado) : [
      { id: 1, texto: 'Definir estructura del Kanban', estado: 'done' },
      { id: 2, texto: 'Probar componentes en Angular', estado: 'doing' }
    ];
  }

  agregar(texto: string) {
    const limpio = texto.trim();
    if (!limpio) return;
    this.tareas.update(lista => [
      ...lista,
      { id: Date.now(), texto: limpio, estado: 'todo' }
    ]);
  }

  mover(id: number, nuevoEstado: EstadoTarea) {
    this.tareas.update(lista =>
      lista.map(t => (t.id === id ? { ...t, estado: nuevoEstado } : t))
    );
  }

  eliminar(id: number) {
    this.tareas.update(lista => lista.filter(t => t.id !== id));
  }
      }
