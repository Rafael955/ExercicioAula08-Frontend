import { ApplicationConfig, DEFAULT_CURRENCY_CODE, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

// Importar o registro da localização
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt'; // Importa os dados de localização para pt-BR

// Registrar os dados de localização
registerLocaleData(localePt)

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    provideHttpClient(), 
    { 
      provide: LOCALE_ID, 
      useValue: 'pt-BR' 
    },
    // Se você usar Pipes de moeda ou número, pode precisar de mais provedores, como:
    { 
      provide: DEFAULT_CURRENCY_CODE, 
      useValue: 'BRL' 
    }
  ]
};
