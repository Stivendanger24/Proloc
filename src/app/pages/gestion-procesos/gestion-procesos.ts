import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-gestion-procesos',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './gestion-procesos.html',
  styleUrl: './gestion-procesos.scss',
})
export class GestionProcesos implements OnInit {
  private seo = inject(SeoService);
  ngOnInit() {
    this.seo.set({
      title: 'Gestión de Procesos Logísticos - Control y Optimización Aduanera',
      description: 'Servicios de gestión de procesos logísticos en Colombia: control de inventarios, trazabilidad, permisos ante INVIMA, ICA, MINCOMERC y Fondo Nacional de Estupefacientes.',
      keywords: 'gestión procesos logísticos, INVIMA trámites, ICA permisos, MINCOMERC Colombia, Fondo Nacional Estupefacientes, control aduanero, trazabilidad logística',
      canonical: 'https://www.proloc.com.co/gestion-procesos',
    });
  }
}
