import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NuevoFormulario } from '../nuevo-formulario/nuevo-formulario';

@Component({
  selector: 'app-formulario',
  imports: [CommonModule,NuevoFormulario],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
isModalVisible: boolean = false;

  abrirModal() {
    this.isModalVisible = true;
  }

  cerrarModal() {
    this.isModalVisible = false;
  }
}
