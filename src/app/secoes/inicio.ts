import { afterNextRender, Component, computed, signal } from '@angular/core';
import { Foto } from '../comum/foto';
import { Icone } from '../comum/icone';
import { OFICIAL, Periodo, PERIODOS } from '../dados/site';

@Component({
  selector: 'bt-inicio',
  imports: [Foto, Icone],
  template: `
    <section class="inicio" id="inicio" aria-labelledby="t-inicio">
      <div class="miolo inicio__grade">
        <div>
          <h1 id="t-inicio">A melhor parte do seu dia</h1>
          <p class="apoio">Escolha a hora em que você treina. São mais de 90 academias no Brasil, e uma delas cabe na sua rotina.</p>
          <div class="chips" role="group" aria-label="Hora do treino">
            @for (p of periodos; track p.id) {
              <button class="chip" type="button" [attr.aria-pressed]="p.id === escolhido()" (click)="escolhido.set(p.id)">{{ p.hora }}</button>
            }
          </div>
          <a class="botao" [href]="oficial + 'academias/'">Encontrar academia <svg btIcone="local"></svg></a>
          <p class="nota">Busca por CEP, bairro ou cidade no site oficial.</p>
        </div>
        <div class="palco">
          <div class="arcos" aria-hidden="true"></div>
          <div class="palco__foto"><img [btFoto]="atual().foto" [urgente]="true" alt=""></div>
          <div class="palco__aula espelho" aria-live="polite">
            <span class="palco__hora">{{ atual().hora }}</span>
            <div>
              <h2>{{ atual().nome }}</h2>
              <p>{{ atual().texto }}</p>
            </div>
          </div>
          <p class="nota">Sugestões de treino. A grade de aulas muda em cada unidade.</p>
        </div>
      </div>
    </section>
  `,
})
export class Inicio {
  protected readonly oficial = OFICIAL;
  protected readonly periodos = PERIODOS;
  protected readonly escolhido = signal<Periodo>('tarde');
  protected readonly atual = computed(() => PERIODOS.find((p) => p.id === this.escolhido())!);

  constructor() {
    // Só no navegador: abre no período em que a pessoa está
    afterNextRender(() => {
      const h = new Date().getHours();
      this.escolhido.set(h >= 5 && h < 11 ? 'manha' : h >= 11 && h < 14 ? 'almoco' : h >= 14 && h < 19 ? 'tarde' : 'noite');
    });
  }
}
