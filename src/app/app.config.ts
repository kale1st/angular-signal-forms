import { ApplicationConfig } from '@angular/core';
import {
  provideRouter,
  withNavigationErrorHandler
} from '@angular/router';
import { provideZoneChangeDetection } from '@angular/core';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection(),
    provideRouter(
      routes,
      withNavigationErrorHandler(error => {
        console.error('Router error:', error);
      })
    )
  ]
};
