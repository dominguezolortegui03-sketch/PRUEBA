import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Cloudinary } from '../services/cloudinary'; 

@Component({
  selector: 'app-nueva-categoria',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './nueva-categoria.html',
  styleUrl: './nueva-categoria.css'
})
export class NuevaCategoria {
  
  @Output() cerrarModal = new EventEmitter<void>();
  @Output() guardarCategoria = new EventEmitter<any>();

  subiendo: boolean = false;

  nuevaCategoria = {
    nombre: '',
    imagenUrl: '',
    descripcion: '',
    tipo: '',
    fecha: '' 
  };

  constructor(private cloudinary: Cloudinary) {}

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.subiendo = true;
      this.cloudinary.subirImagen(file).subscribe({
        next: (respuesta) => {
          this.nuevaCategoria.imagenUrl = respuesta.secure_url;
          this.subiendo = false;
        },
        error: (err) => {
          console.error('Error al subir:', err);
          this.subiendo = false;
        }
      });
    }
  }

  cerrar() {
    this.cerrarModal.emit();
  }

  guardar() {
    const ahora = new Date();
    const dia = String(ahora.getDate()).padStart(2, '0');
    const mes = String(ahora.getMonth() + 1).padStart(2, '0');
    const anio = String(ahora.getFullYear()).slice(-2);
    const horas = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    
    this.nuevaCategoria.fecha = `${dia}/${mes}/${anio} - ${horas}:${minutos} hrs.`;

    this.guardarCategoria.emit(this.nuevaCategoria);
  }
}