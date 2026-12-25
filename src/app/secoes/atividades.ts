import { Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { Foto } from '../comum/foto';
import { Icone } from '../comum/icone';
import { AULAS, FILTROS, OFICIAL, PROGRAMAS } from '../dados/site';

type Filtro = (typeof FILTROS)[number]['id'];

@Component({
  selector: 'bt-atividades',
  imports: [Foto, Icone],
  template: `
    <section class="secao orbs" id="atividades" aria-labelledby="t-atividades">
      <div class="miolo">
        <div class="cabeca">
          <p class="overline">Atividades</p>
          <h2 id="t-atividades">Aulas e programas da casa</h2>
        </div>
        <div class="chips atividades__filtros" role="group" aria-label="Filtrar atividades">
          @for (f of filtros; track f.id) {
            <button class="chip" type="button" [attr.aria-pressed]="f.id === filtro()" (click)="filtrar(f.id)">{{ f.nome }}</button>
          }
        </div>
        <ul #lista class="aulas" tabindex="0" aria-label="Atividades">
          @for (a of aulas(); track a.nome) {
            <li class="vidro" [class.vertical]="a.vertical">
              <img [btFoto]="a.foto" alt="">
              <div>
                <h3>{{ a.nome }}</h3>
                @if (a.texto) { <p>{{ a.texto }}</p> }
              </div>
            </li>
          }
        </ul>
        <h3 class="programas__titulo">Programas para seguir</h3>
        <ul class="programas">
          @for (p of programas; track p.nome) {
            <li class="vidro"><svg [btIcone]="p.icone"></svg><h4>{{ p.nome }}</h4><p>{{ p.texto }}</p></li>
          }
        </ul>
        <a class="botao botao--secundario" [href]="oficial + 'agenda/'">Ver horários por unidade</a>
      </div>
    </section>
  `,
})
export class Atividades {
  protected readonly oficial = OFICIAL;
  protected readonly filtros = FILTROS;
  protected readonly programas = PROGRAMAS;
  protected readonly filtro = signal<Filtro>('todas');
  protected readonly aulas = computed(() => {
    const f = this.filtro();
    return f === 'todas' ? AULAS : AULAS.filter((a) => a.tipos.includes(f));
  });
  private readonly lista = viewChild.required<ElementRef<HTMLElement>>('lista');

  protected filtrar(id: Filtro) {
    this.filtro.set(id);
    this.lista().nativeElement.scrollLeft = 0;
  }
}
