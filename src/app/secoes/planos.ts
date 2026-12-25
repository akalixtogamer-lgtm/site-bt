import { Component, computed, signal } from '@angular/core';
import { Foto } from '../comum/foto';
import { acharPlano, COMPARACAO, PERGUNTAS, Respostas } from '../dados/planos';
import { OFICIAL } from '../dados/site';

@Component({
  selector: 'bt-planos',
  imports: [Foto],
  template: `
    <section class="secao claro" id="planos" aria-labelledby="t-planos">
      <div class="miolo">
        <div class="cabeca">
          <p class="overline">Planos</p>
          <h2 id="t-planos">Três respostas, um plano</h2>
          <p class="apoio">Todos incluem musculação, cardio e aulas coletivas. Natação entra como upgrade.</p>
        </div>
        <div class="achador">
          <!-- Não é um formulário: as respostas ficam na tela e nada é enviado -->
          <div class="achador__perguntas vidro">
            @for (p of perguntas; track p.chave) {
              <fieldset>
                <legend>{{ p.titulo }}</legend>
                <div class="chips">
                  @for (o of p.opcoes; track o.valor) {
                    <label>
                      <input type="radio" [name]="p.chave" [value]="o.valor" [checked]="respostas()[p.chave] === o.valor" (change)="responder(p.chave, o.valor)">
                      <span class="chip">{{ o.nome }}</span>
                    </label>
                  }
                </div>
              </fieldset>
            }
          </div>
          <div class="resultado vidro" aria-live="polite">
            <div class="resultado__foto"><img [btFoto]="plano().foto" alt=""></div>
            <div class="resultado__texto">
              <p class="etiqueta">Seu plano</p>
              <h3>{{ plano().nome }}</h3>
              <p>{{ plano().texto }}</p>
              <p class="limite">{{ plano().limite }}</p>
              <a class="botao" [href]="oficial + 'planos/'">Ver valor na minha unidade</a>
            </div>
          </div>
        </div>
        <div class="tabela vidro">
          <table>
            <thead>
              <tr><th scope="col">Plano</th><th scope="col">Para quem</th><th scope="col">Onde treina</th><th scope="col">Bom saber</th></tr>
            </thead>
            <tbody>
              @for (l of comparacao; track l.plano) {
                <tr [class.ativo]="l.plano === plano().linha">
                  <th scope="row">{{ l.plano }}</th><td>{{ l.quem }}</td><td>{{ l.onde }}</td><td>{{ l.saber }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `,
})
export class Planos {
  protected readonly oficial = OFICIAL;
  protected readonly perguntas = PERGUNTAS;
  protected readonly comparacao = COMPARACAO;
  protected readonly respostas = signal<Respostas>({ idade: 'adulto', onde: 'regiao', ritmo: 'semana' });
  protected readonly plano = computed(() => acharPlano(this.respostas()));

  protected responder(chave: keyof Respostas, valor: string) {
    this.respostas.update((r) => ({ ...r, [chave]: valor }));
  }
}
