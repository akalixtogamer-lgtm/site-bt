import { Component } from '@angular/core';
import { Foto } from '../comum/foto';
import { NUMEROS, OFICIAL } from '../dados/site';

@Component({
  selector: 'bt-franquia',
  imports: [Foto],
  template: `
    <section class="secao franquia" id="franquia" aria-labelledby="t-franquia">
      <div class="miolo">
        <div class="franquia__grade">
          <div>
            <p class="overline">Franquia</p>
            <h2 id="t-franquia">Leve a Bodytech para a sua cidade</h2>
            <p class="apoio">Três décadas de operação, com projeto de arquitetura, marketing e gestão para quem abre uma unidade.</p>
            <a class="botao" [href]="oficial + 'franqueado/'">Quero ser franqueado</a>
          </div>
          <img btFoto="franquia" alt="Salão de musculação com teto de ripas de madeira iluminado">
        </div>
        <ul class="numeros">
          @for (n of numeros; track n.valor) {
            <li class="vidro"><strong>{{ n.valor }}</strong><span>{{ n.legenda }}</span></li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Franquia {
  protected readonly oficial = OFICIAL;
  protected readonly numeros = NUMEROS;
}
