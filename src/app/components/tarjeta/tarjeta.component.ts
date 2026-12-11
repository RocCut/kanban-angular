import { Component, input, output } from '@angular/core';
import { Tarea, EstadoTarea } from '../../models/tarea.model';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  template: `
    <article>
      <p>{{ tarea().texto }}</p>
      <footer style="display: flex; gap: 0.5rem; justify-content: space-between;">
        <div>
          @if (tarea().estado !== 'todo') {
            <button type="button" (click)="cambiarEstado.emit(anterior())">←</button>
          }
          @if (tarea().estado !== 'done') {
            <button type="button" (click)="cambiarEstado.emit(siguiente())">→</button>
          }
        </div>
        <button type="button" class="danger" (click)="borrar.emit()">✕</button>
      </footer>
    </article>
  `
})
export class TarjetaComponent {
  tarea = input.required<Tarea>();
  cambiarEstado = output<EstadoTarea>();
  borrar = output<void>();

  anterior(): EstadoTarea {
    return this.tarea().estado === 'done' ? 'doing' : 'todo';
  }

  siguiente(): EstadoTarea {
    return this.tarea().estado === 'todo' ? 'doing' : 'done';
  }
}
