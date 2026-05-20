import { Component, OnInit, OnDestroy, AfterViewInit, signal, ElementRef, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SeoService } from '../../services/seo.service';

interface Slide { image:string; tag:string; title:string; description:string; btnText:string; btnLink:string; }

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy, AfterViewInit {
  private seo        = inject(SeoService);
  private platformId = inject(PLATFORM_ID);

  slides: Slide[] = [
    { image:'assets/images/imagen3-1.png', tag:'Comercio Exterior', title:'Asesoria en comercio exterior', description:'Brindamos acompanamiento experto en tramites aduaneros, permisos y normativas para el movimiento eficiente de tus mercancias a nivel global.', btnText:'Contactenos', btnLink:'/contactenos' },
    { image:'assets/images/imagen1.png', tag:'Logistica Integral', title:'Logistica Nacional e Internacional', description:'Conectamos tu empresa con los mejores operadores de carga y soluciones de transporte en Colombia y el mundo, optimizando tiempos y costos.', btnText:'Conoce mas', btnLink:'/transporte' },
    { image:'assets/images/imagen2.png', tag:'Gestion de Procesos', title:'Tecnologia al servicio de tu logistica', description:'Monitoreamos y gestionamos tus procesos logisticos con herramientas digitales de vanguardia para garantizar visibilidad y control en tiempo real.', btnText:'Ver servicios', btnLink:'/gestion-procesos' },
  ];
  currentSlide = signal(0);
  private autoInterval?: ReturnType<typeof setInterval>;
  counter1 = signal(0);
  counter2 = signal(0);
  counter3 = signal(0);
  private countersStarted = false;

  // Acordeón
  activeAccordion = signal<number | null>(null);
  accordionItems = [
    { title: 'Asesoría en comercio exterior y aduanas', description: 'Orientación profesional para gestionar importaciones y exportaciones, asegurando el cumplimiento de normativas aduaneras, reduciendo riesgos y optimizando tiempos en el comercio internacional.', icon: 'fa-file-contract' },
    { title: 'Logística y transporte internacional', description: 'Soluciones especializadas para el transporte eficiente de mercancías entre diferentes países, garantizando el cumplimiento de normativas internacionales y una gestión adecuada de rutas y costos.', icon: 'fa-globe-americas' },
    { title: 'Logística y transporte nacional', description: 'Servicios dedicados al transporte de mercancías dentro del territorio nacional, asegurando entregas rápidas y seguras, con una planificación de rutas eficiente y control de tiempos.', icon: 'fa-truck' },
    { title: 'Logística de almacenamiento y control de inventario', description: 'Gestión integral de almacenes y stock, asegurando la adecuada organización, control y disponibilidad de productos, optimizando el espacio y facilitando la rotación del inventario.', icon: 'fa-warehouse' },
    { title: 'Gestión de procesos ante entidades del estado colombiano', description: 'Manejo de trámites y requisitos legales ante entidades gubernamentales como MINCOMERCIO, FNE, INVIMA e ICA, asegurando el cumplimiento normativo y agilizando procesos para empresas.', icon: 'fa-landmark' },
  ];

  toggleAccordion(index: number) {
    this.activeAccordion.update(current => current === index ? null : index);
  }
  contactForm = { nombre:'', empresa:'', email:'', telefono:'', servicio:'', mensaje:'' };
  formSent = signal(false);
  private scrollObserver?: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.startAuto();
    this.seo.set({
      title: 'Agente Operador Logístico en Colombia - Comercio Exterior y Aduanas',
      description: 'Proloc, agente operador logístico en Colombia. Expertos en comercio exterior, transporte marítimo, aéreo y terrestre, gestión aduanera y trámites ante INVIMA, ICA, MINCOMERC.',
      keywords: 'agente logístico Colombia, comercio exterior Colombia, transporte de carga, aduanas Colombia, INVIMA, ICA, logística internacional, Bogotá, importación exportación',
      ogImage: 'https://www.proloc.com.co/assets/images/imagen1.png',
    });
    if (isPlatformBrowser(this.platformId)) {
      this.seo.injectJsonLd({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        'name': 'Proloc - Procesos Logísticos de Colombia SAS',
        'description': 'Agente Operador Logístico especializado en comercio exterior, transporte y gestión aduanera en Colombia.',
        'url': 'https://www.proloc.com.co',
        'telephone': '+57-601-000-0000',
        'email': 'info@proloc.com.co',
        'address': { '@type':'PostalAddress', 'addressLocality':'Bogotá', 'addressRegion':'DC', 'addressCountry':'CO' },
        'geo': { '@type':'GeoCoordinates', 'latitude': 4.711, 'longitude': -74.0721 },
        'openingHoursSpecification': [{ '@type':'OpeningHoursSpecification', 'dayOfWeek':['Monday','Tuesday','Wednesday','Thursday','Friday'], 'opens':'08:00', 'closes':'18:00' }],
        'sameAs': ['https://www.linkedin.com/company/proloc','https://www.facebook.com/proloc'],
        'serviceArea': { '@type':'Country', 'name':'Colombia' },
        'hasOfferCatalog': {
          '@type': 'OfferCatalog',
          'name': 'Servicios Logísticos',
          'itemListElement': [
            { '@type':'Offer', 'itemOffered': { '@type':'Service', 'name':'Transporte Marítimo', 'description':'Gestión de carga marítima internacional' } },
            { '@type':'Offer', 'itemOffered': { '@type':'Service', 'name':'Transporte Aéreo', 'description':'Servicios de carga aérea nacional e internacional' } },
            { '@type':'Offer', 'itemOffered': { '@type':'Service', 'name':'Gestión Aduanera', 'description':'Trámites ante DIAN, INVIMA, ICA y MINCOMERC' } },
            { '@type':'Offer', 'itemOffered': { '@type':'Service', 'name':'Comercio Exterior', 'description':'Asesoría especializada en importación y exportación' } },
          ]
        }
      });
    }
  }
  ngOnDestroy() { this.stopAuto(); this.scrollObserver?.disconnect(); }
  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initScrollAnimations();
      this.initCounterObserver();
    }
  }
  startAuto() { this.autoInterval = setInterval(() => this.nextSlide(), 5500); }
  stopAuto()  { if (this.autoInterval) clearInterval(this.autoInterval); }
  nextSlide() { this.currentSlide.update(i => (i + 1) % this.slides.length); }
  prevSlide() { this.currentSlide.update(i => (i - 1 + this.slides.length) % this.slides.length); }
  goToSlide(i: number) { this.currentSlide.set(i); this.stopAuto(); this.startAuto(); }
  onContactSubmit() {
    this.formSent.set(true);
    setTimeout(() => this.formSent.set(false), 4000);
    this.contactForm = { nombre:'', empresa:'', email:'', telefono:'', servicio:'', mensaje:'' };
  }
  private animateCount(sig: ReturnType<typeof signal<number>>, target: number, duration = 2000) {
    const steps = 60; const stepTime = duration / steps; let current = 0; const inc = target / steps;
    const timer = setInterval(() => {
      current = Math.min(current + inc, target);
      sig.set(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, stepTime);
  }
  private initCounterObserver() {
    const statsEl = this.el.nativeElement.querySelector('.procesos-stats');
    if (!statsEl) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.countersStarted) {
          this.countersStarted = true;
          this.animateCount(this.counter1, 20, 1800);
          this.animateCount(this.counter2, 500, 2200);
          this.animateCount(this.counter3, 100, 1600);
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    obs.observe(statsEl);
  }
  private initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('anim-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    const targets = this.el.nativeElement.querySelectorAll('.anim');
    targets.forEach((t: Element) => observer.observe(t));
    this.scrollObserver = observer;
  }
}
