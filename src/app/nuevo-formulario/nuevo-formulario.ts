import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nuevo-formulario',
  imports: [CommonModule],
  templateUrl: './nuevo-formulario.html',
  styleUrl: './nuevo-formulario.css',
})
export class NuevoFormulario {
@Output() cerrar = new EventEmitter<void>();

  cerrarModal() {
    this.cerrar.emit();
  }
}
