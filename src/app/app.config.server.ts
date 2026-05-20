import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes, RenderMode } from '@angular/ssr';
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(
      withRoutes([
        { path: '',                 renderMode: RenderMode.Prerender },
        { path: 'nosotros',         renderMode: RenderMode.Prerender },
        { path: 'transporte',       renderMode: RenderMode.Prerender },
        { path: 'gestion-procesos', renderMode: RenderMode.Prerender },
        { path: 'contactenos',      renderMode: RenderMode.Prerender },
        { path: '**',               renderMode: RenderMode.Client },
      ])
    ),
  ]
};

export const AppServerConfig = mergeApplicationConfig(appConfig, serverConfig);
