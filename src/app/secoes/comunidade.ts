import { Component } from '@angular/core';
import { Foto } from '../comum/foto';
import { COMUNIDADE } from '../dados/site';

@Component({
  selector: 'bt-comunidade',
  imports: [Foto],
  template: `
    <section class="secao orbs" aria-labelledby="t-comunidade">
      <div class="miolo">
        <div class="cabeca"><h2 id="t-comunidade">Comunidade</h2></div>
        <ul class="linha comunidade">
          @for (c of fotos; track c.nome) {
            <li [class]="c.proporcao ?? ''"><img [btFoto]="c.foto" [alt]="c.alt"><h3>{{ c.nome }}</h3></li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Comunidade {
  protected readonly fotos = COMUNIDADE;
}
