import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // Necesario para algunas directivas de Angular

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  
  dashboardData = {
    kpis: {
      ingresos: {
        valor: 'S/ 4650.00',
        variacion: '+ S/50k',
        esPositivo: true,
        textoVariacion: 'Desde el mes pasado'
      },
      clientes: {
        valor: '4790',
        variacion: '-30 clientes',
        esPositivo: false,
        textoVariacion: 'Desde el mes pasado'
      },
      inversion: {
        valor: 'S/ 5460.00k',
        variacion: '+ S/32k',
        esPositivo: true,
        textoVariacion: 'Desde el mes pasado'
      },
      ganancia: {
        valor: 'S/ 460.00',
        variacion: '- S/50k',
        esPositivo: false,
        textoVariacion: 'Desde el mes pasado'
      }
    },
    
    metricasDonut: [
      { periodo: 'Anual', porcentaje: '100%', monto: 'S/4500' },
      { periodo: 'Mensual', porcentaje: '60%', monto: 'S/4500' },
      { periodo: 'Semanal', porcentaje: '20%', monto: 'S/4500' },
      { periodo: 'Diario', porcentaje: '30%', monto: 'S/4500' }
    ],

    referidos: [
      { cantidad: 1024, tipo: 'Referidos Directos', porcentaje: 87, colorClase: 'custom-bg-green' },
      { cantidad: 850, tipo: 'Referidos Indirectos', porcentaje: 65, colorClase: 'custom-bg-blue' }
    ]
  };

  ngOnInit() {
    console.log("Datos del Dashboard cargados:", this.dashboardData);
  }
}