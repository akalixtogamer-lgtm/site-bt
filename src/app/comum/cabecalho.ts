import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { OFICIAL } from '../dados/site';

@Component({
  selector: 'bt-cabecalho',
  host: { '(document:keydown.escape)': 'fecharComTeclado()' },
  template: `
    <header class="topo">
      <div class="topo__linha">
        <a class="topo__logo" href="#inicio" aria-label="Bodytech, início">
          <img src="img/logo-negativa.svg" alt="Bodytech" width="120" height="45">
        </a>
        <button #botao class="topo__menu" type="button" aria-controls="menu" [attr.aria-expanded]="aberto()" (click)="aberto.set(!aberto())">
          {{ aberto() ? 'Fechar' : 'Menu' }}
        </button>
        <nav class="topo__nav" id="menu" aria-label="Principal" [class.aberto]="aberto()">
          @for (item of itens; track item.destino) {
            <a [href]="item.destino" (click)="aberto.set(false)">{{ item.nome }}</a>
          }
        </nav>
        <a class="botao topo__acao" href="#planos">Achar meu plano</a>
      </div>
    </header>
  `,
})
export class Cabecalho {
  protected readonly aberto = signal(false);
  private readonly botao = viewChild.required<ElementRef<HTMLButtonElement>>('botao');

  protected readonly itens = [
    { nome: 'Academias', destino: '#academias' },
    { nome: 'Planos', destino: '#planos' },
    { nome: 'Atividades', destino: '#atividades' },
    { nome: 'Diferenciais', destino: '#diferenciais' },
    { nome: 'Babies & Kids', destino: '#kids' },
    { nome: 'Franquia', destino: '#franquia' },
    { nome: 'Horários', destino: OFICIAL + 'agenda/' },
  ];

  protected fecharComTeclado() {
    if (!this.aberto()) return;
    this.aberto.set(false);
    this.botao().nativeElement.focus();
  }
}
