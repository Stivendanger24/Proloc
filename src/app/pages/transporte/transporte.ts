import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-transporte',
  standalone: true,
  templateUrl: './transporte.html',
  styleUrl: './transporte.scss',
})
export class Transporte implements OnInit {
  private seo = inject(SeoService);
  ngOnInit() {
    this.seo.set({
      title: 'Transporte de Carga Marítimo, Aéreo y Terrestre en Colombia',
      description: 'Servicios de transporte de carga marítimo, aéreo y terrestre en Colombia y el mundo. Proloc gestiona el movimiento eficiente de tus mercancías con cobertura nacional e internacional.',
      keywords: 'transporte marítimo Colombia, transporte aéreo de carga, transporte terrestre Colombia, carga internacional, freight forwarder Colombia, logística de transporte',
      canonical: 'https://www.proloc.com.co/transporte',
      ogImage: 'https://www.proloc.com.co/assets/images/containers-2018438_1280.jpg',
    });
  }
}
