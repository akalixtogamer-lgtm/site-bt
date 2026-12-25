import { Component } from '@angular/core';
import { Foto } from '../comum/foto';
import { KIDS, OFICIAL } from '../dados/site';

@Component({
  selector: 'bt-kids',
  imports: [Foto],
  template: `
    <section class="secao claro" id="kids" aria-labelledby="t-kids">
      <div class="miolo">
        <div class="kids__topo">
          <div>
            <h2 id="t-kids">Babies &amp; Kids</h2>
            <p class="apoio">Movimento, aprendizado e amizade, com professores experientes e espaços seguros. A matrícula é feita na academia que a família escolher.</p>
            <a class="botao" [href]="oficial + 'kids/'">Conhecer as atividades</a>
          </div>
          <img btFoto="kids-capa" alt="Crianças tocando tambores coloridos em uma aula">
        </div>
        <ul class="linha kids__aulas" tabindex="0" aria-label="Atividades infantis">
          @for (k of atividades; track k.nome) {
            <li [class]="k.proporcao ?? ''"><img [btFoto]="k.foto" alt=""><h3>{{ k.nome }}</h3></li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Kids {
  protected readonly oficial = OFICIAL;
  protected readonly atividades = KIDS;
}
