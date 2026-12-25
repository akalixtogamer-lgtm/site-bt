import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withNoIncrementalHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  // Sem hidratação incremental: ela embute scripts no HTML, e a política de segurança os bloqueia
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(withNoIncrementalHydration())],
};
