import { Component, OnInit, OnDestroy, AfterViewInit, signal, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Slide { image:string; tag:string; title:string; description:string; btnText:string; btnLink:string; }

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy, AfterViewInit {
  slides: Slide[] = [
    { image:'assets/images/imagen3-1.png', tag:'Comercio Exterior', title:'Asesoria en comercio exterior', description:'Brindamos acompanamiento experto en tramites aduaneros, permisos y normativas para el movimiento eficiente de tus mercancias a nivel global.', btnText:'Contactenos', btnLink:'/contactenos' },
    { image:'assets/images/imagen1.png', tag:'Logistica Integral', title:'Logistica Nacional e Internacional', description:'Conectamos tu empresa con los mejores operadores de carga y soluciones de transporte en Colombia y el mundo, optimizando tiempos y costos.', btnText:'Conoce mas', btnLink:'/transporte' },
    { image:'assets/images/imagen2.png', tag:'Gestion de Procesos', title:'Tecnologia al servicio de tu logistica', description:'Monitoreamos y gestionamos tus procesos logisticos con herramientas digitales de vanguardia para garantizar visibilidad y control en tiempo real.', btnText:'Ver servicios', btnLink:'/gestion-procesos' },
  ];
  currentSlide = signal(0);
  private autoInterval?: ReturnType<typeof setInterval>;

  // Contadores animados
  counter1 = signal(0);
  counter2 = signal(0);
  counter3 = signal(0);
  private countersStarted = false;

  contactForm = { nombre:'', empresa:'', email:'', telefono:'', servicio:'', mensaje:'' };
  formSent = signal(false);

  private scrollObserver?: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngOnInit() { this.startAuto(); }
  ngOnDestroy() {
    this.stopAuto();
    this.scrollObserver?.disconnect();
  }

  ngAfterViewInit() {
    this.initScrollAnimations();
    this.initCounterObserver();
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

  private animateCount(signal: ReturnType<typeof import('@angular/core').signal<number>>, target: number, duration = 2000) {
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;
    const inc = target / steps;
    const timer = setInterval(() => {
      current = Math.min(current + inc, target);
      signal.set(Math.floor(current));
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
        if (entry.isIntersecting) {
          entry.target.classList.add('anim-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    const targets = this.el.nativeElement.querySelectorAll('.anim');
    targets.forEach((t: Element) => observer.observe(t));
    this.scrollObserver = observer;
  }
}
