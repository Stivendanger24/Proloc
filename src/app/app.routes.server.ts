import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '',                 renderMode: RenderMode.Prerender },
  { path: 'nosotros',         renderMode: RenderMode.Prerender },
  { path: 'transporte',       renderMode: RenderMode.Prerender },
  { path: 'gestion-procesos', renderMode: RenderMode.Prerender },
  { path: 'contactenos',      renderMode: RenderMode.Prerender },
  { path: '**',               renderMode: RenderMode.Prerender },
];
