import { Component, OnInit, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-contactenos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contactenos.html',
  styleUrl: './contactenos.scss',
})
export class Contactenos implements OnInit {
  private seo = inject(SeoService);
  contactForm = { nombre:'', empresa:'', email:'', telefono:'', servicio:'', mensaje:'' };
  sent = signal(false);

  ngOnInit() {
    this.seo.set({
      title: 'Contáctenos - Asesoría Logística y Comercio Exterior en Colombia',
      description: 'Contáctate con Proloc para asesoría en logística, comercio exterior, transporte de carga y gestión aduanera en Colombia. Respondemos en menos de 24 horas.',
      keywords: 'contacto logística Colombia, asesoría comercio exterior, cotizar transporte carga, consultoría aduanera Bogotá',
      canonical: 'https://www.proloc.com.co/contactenos',
    });
  }

  onSubmit() {
    this.sent.set(true);
    setTimeout(() => this.sent.set(false), 4000);
    this.contactForm = { nombre:'', empresa:'', email:'', telefono:'', servicio:'', mensaje:'' };
  }
}
