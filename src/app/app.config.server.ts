import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { LocalstorageService } from './core/localstorage.service';
import { LocalstorageServerService } from './core/localstorage.server.service';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    {
      provide: LocalstorageService,
      useClass: LocalstorageServerService,
    },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
