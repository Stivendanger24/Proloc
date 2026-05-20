import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.scss',
})
export class Nosotros implements OnInit {
  private seo = inject(SeoService);
  ngOnInit() {
    this.seo.set({
      title: 'Quiénes Somos - Empresa Logística con 20+ Años de Experiencia',
      description: 'Conoce Proloc, empresa colombiana especializada en logística internacional, comercio exterior y gestión aduanera con más de 20 años de experiencia en Colombia.',
      keywords: 'empresa logística Colombia, agente aduanal Colombia, operador logístico Bogotá, comercio exterior, historia empresa logística',
      canonical: 'https://www.proloc.com.co/nosotros',
    });
  }
}
