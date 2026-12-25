import { Component, signal } from '@angular/core';
import { Foto } from '../comum/foto';
import { ESPACOS } from '../dados/site';

@Component({
  selector: 'bt-diferenciais',
  imports: [Foto],
  template: `
    <section class="secao claro" id="diferenciais" aria-labelledby="t-diferenciais">
      <div class="miolo dif">
        <div>
          <p class="overline">Diferenciais</p>
          <h2 id="t-diferenciais">O treino é uma parte. O resto também conta.</h2>
          <p class="apoio">Acompanhamento individual, equipe em formação contínua e uma estrutura para antes e depois da aula.</p>
          <div class="chips dif__opcoes" role="group" aria-label="Escolha um espaço">
            @for (e of espacos; track e.nome) {
              <button class="chip" type="button" [attr.aria-pressed]="e === atual()" (click)="atual.set(e)">{{ e.nome }}</button>
            }
          </div>
        </div>
        <div class="dif__foto"><img [btFoto]="atual().foto" [alt]="atual().alt"></div>
      </div>
    </section>
  `,
})
export class Diferenciais {
  protected readonly espacos = ESPACOS;
  protected readonly atual = signal(ESPACOS[0]);
}
