import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';

export default (contexto: BootstrapContext) => bootstrapApplication(App, config, contexto);
