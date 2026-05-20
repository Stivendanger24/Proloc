import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoConfig {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
}

const BASE_URL = 'https://www.proloc.com.co';
const DEFAULT_IMAGE = `${BASE_URL}/assets/images/logo.png`;
const COMPANY = 'Proloc - Procesos Logísticos de Colombia SAS';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private meta       = inject(Meta);
  private titleSvc   = inject(Title);
  private platformId = inject(PLATFORM_ID);

  set(config: SeoConfig) {
    const fullTitle = `${config.title} | ${COMPANY}`;
    const url       = config.canonical ?? BASE_URL;
    const image     = config.ogImage ?? DEFAULT_IMAGE;

    this.titleSvc.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description',        content: config.description });
    this.meta.updateTag({ name: 'keywords',           content: config.keywords ?? '' });
    this.meta.updateTag({ name: 'robots',             content: 'index, follow' });
    this.meta.updateTag({ name: 'language',           content: 'Spanish' });
    this.meta.updateTag({ name: 'author',             content: COMPANY });
    this.meta.updateTag({ name: 'geo.region',         content: 'CO-DC' });
    this.meta.updateTag({ name: 'geo.placename',      content: 'Bogotá, Colombia' });
    this.meta.updateTag({ property: 'og:title',       content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:url',         content: url });
    this.meta.updateTag({ property: 'og:image',       content: image });
    this.meta.updateTag({ property: 'og:type',        content: 'website' });
    this.meta.updateTag({ property: 'og:locale',      content: 'es_CO' });
    this.meta.updateTag({ property: 'og:site_name',   content: COMPANY });
    this.meta.updateTag({ name: 'twitter:card',        content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title',       content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: config.description });
    this.meta.updateTag({ name: 'twitter:image',       content: image });

    if (isPlatformBrowser(this.platformId)) {
      this.setCanonical(url);
    }
  }

  injectJsonLd(schema: object) {
    if (!isPlatformBrowser(this.platformId)) return;
    const existing = document.querySelector('script[type="application/ld+json"]');
    if (existing) existing.remove();
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.text = JSON.stringify(schema);
    document.head.appendChild(s);
  }

  private setCanonical(url: string) {
    const existing = document.querySelector('link[rel="canonical"]');
    if (existing) { existing.setAttribute('href', url); return; }
    const link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', url);
    document.head.appendChild(link);
  }
}
