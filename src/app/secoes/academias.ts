import { Component } from '@angular/core';
import { Foto } from '../comum/foto';
import { OFICIAL, UNIDADES } from '../dados/site';

@Component({
  selector: 'bt-academias',
  imports: [Foto],
  template: `
    <section class="secao orbs" id="academias" aria-labelledby="t-academias">
      <div class="miolo">
        <div class="cabeca">
          <p class="overline">Academias</p>
          <h2 id="t-academias">Sua academia ideal</h2>
          <p class="apoio">Mais de 90 unidades pelo Brasil. Conheça três delas ou procure a mais perto de você.</p>
        </div>
        <div class="unidades">
          <figure class="unidades__capa vidro"><img btFoto="academia-fachada" alt="Fachada de uma Bodytech à noite, com o símbolo bt em frente ao prédio"></figure>
          <ul class="unidades__lista">
            @for (u of unidades; track u.nome) {
              <li class="vidro">
                <img [btFoto]="u.foto" [alt]="u.alt">
                <div>
                  <h3>{{ u.nome }}</h3>
                  @if (u.local) { <p>{{ u.local }}</p> }
                </div>
              </li>
            }
          </ul>
        </div>
        <a class="botao botao--secundario" [href]="oficial + 'academias/'">Ver todas as academias</a>
      </div>
    </section>
  `,
})
export class Academias {
  protected readonly oficial = OFICIAL;
  protected readonly unidades = UNIDADES;
}
