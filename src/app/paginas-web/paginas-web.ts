import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cloudinary } from '../services/cloudinary';
import { NuevaCategoria } from '../nueva-categoria/nueva-categoria';

@Component({
  selector: 'app-paginas-web',
  standalone: true,
  imports: [CommonModule, NuevaCategoria],
  templateUrl: './paginas-web.html',
  styleUrl: './paginas-web.css',
})
export class PaginasWeb implements OnInit {
  mostrarModal: boolean = false;
  categorias: any[] = [];

  private dataInicial = [
    {
      id: 1,
      nombre: 'Recursos gráficos',
      subtitulo: 'Recursos gráficos',
      imagenUrl: 'https://picsum.photos/seed/1/40/40',
      descripcion: 'Recursos gráficos que se usarán en páginas web corporativas.',
      fecha: '15/04/24 - 06:30 hrs.',
      tipo: 'Imágenes'
    },
    {
      id: 2,
      nombre: 'Manuales Legales',
      subtitulo: 'Manuales Legales',
      imagenUrl: 'https://picsum.photos/seed/3/40/40',
      descripcion: 'Documentación y contratos legales actualizados.',
      fecha: '15/04/24 - 06:30 hrs.',
      tipo: 'Documento'
    },
    {
      id: 3,
      nombre: 'Capacitaciones',
      subtitulo: 'Capacitaciones',
      imagenUrl: 'https://picsum.photos/seed/5/40/40',
      descripcion: 'Videos explicativos del funcionamiento interno.',
      fecha: '15/04/24 - 06:30 hrs.',
      tipo: 'Videos'
    },
    {
      id: 4,
      nombre: 'LVL CONSULTING',
      subtitulo: 'LVL CONSULTING',
      imagenUrl: 'https://res.cloudinary.com/dus5wg8cc/image/upload/v1771910152/ficngzb3i8tbismadjdq.jpg',
      descripcion: 'creación de software personalizado para soluciones empresariales en plataformas móviles y web',
      fecha: '15/04/24 - 06:30 hrs.',
      tipo: 'Videos'
    }
  ];

  constructor(private cloudinary: Cloudinary) {}

  
  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    const localData = localStorage.getItem('misCategoriasData');
    if (localData) {
      this.categorias = JSON.parse(localData);
    } else {
      this.categorias = [...this.dataInicial];
      this.actualizarLocalStorage();
    }
  }

  actualizarLocalStorage() {
    localStorage.setItem('misCategoriasData', JSON.stringify(this.categorias));
  }

  abrirModal() {
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  recibirNuevaCategoria(nuevaData: any) {
    const nuevaFila = {
      id: this.categorias.length > 0 ? Math.max(...this.categorias.map(c => c.id)) + 1 : 1,
      nombre: nuevaData.nombre,
      subtitulo: nuevaData.nombre, 
      imagenUrl: nuevaData.imagenUrl || `https://picsum.photos/seed/${Math.random()}/40/40`, 
      descripcion: nuevaData.descripcion,
      fecha: nuevaData.fecha, 
      tipo: nuevaData.tipo
    };

    this.categorias.unshift(nuevaFila);
    
    this.actualizarLocalStorage();
    
    this.cerrarModal();
  }

  obtenerClaseBadge(tipo: string): string {
    switch (tipo) {
      case 'Imágenes': return 'badge-orange';
      case 'Documento': return 'badge-green';
      case 'Videos': return 'badge-blue';
      default: return 'badge-blue'; 
    }
  }
}