import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KanbanService } from './services/kanban.service';
import { TarjetaComponent } from './components/tarjeta/tarjeta.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, TarjetaComponent],
  template: `
    <main>
      <h1>Mi Kanban</h1>

      <form (ngSubmit)="crear()" style="display: flex; gap: 0.5rem;">
        <input
          type="text"
          name="nueva"
          [(ngModel)]="nuevoTexto"
          placeholder="Nueva tarea..."
          required
        />
        <button type="submit">Agregar</button>
      </form>

      <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;">
        <div>
          <h2>Por hacer ({{ kanban.porHacer().length }})</h2>
          @for (t of kanban.porHacer(); track t.id) {
            <app-tarjeta
              [tarea]="t"
              (cambiarEstado)="kanban.mover(t.id, $event)"
              (borrar)="kanban.eliminar(t.id)"
            />
          }
        </div>

        <div>
          <h2>En curso ({{ kanban.enCurso().length }})</h2>
          @for (t of kanban.enCurso(); track t.id) {
            <app-tarjeta
              [tarea]="t"
              (cambiarEstado)="kanban.mover(t.id, $event)"
              (borrar)="kanban.eliminar(t.id)"
            />
          }
        </div>

        <div>
          <h2>Hecho ({{ kanban.hecho().length }})</h2>
          @for (t of kanban.hecho(); track t.id) {
            <app-tarjeta
              [tarea]="t"
              (cambiarEstado)="kanban.mover(t.id, $event)"
              (borrar)="kanban.eliminar(t.id)"
            />
          }
        </div>
      </section>
    </main>
  `
})
export class AppComponent {
  kanban = inject(KanbanService);
  nuevoTexto = signal('');

  crear() {
    this.kanban.agregar(this.nuevoTexto());
    this.nuevoTexto.set('');
  }
}
