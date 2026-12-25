import { Component } from '@angular/core';
import { Cabecalho } from './comum/cabecalho';
import { Rodape } from './comum/rodape';
import { Academias } from './secoes/academias';
import { Aplicativo } from './secoes/aplicativo';
import { Atividades } from './secoes/atividades';
import { Comunidade } from './secoes/comunidade';
import { Diferenciais } from './secoes/diferenciais';
import { Franquia } from './secoes/franquia';
import { Inicio } from './secoes/inicio';
import { Kids } from './secoes/kids';
import { Planos } from './secoes/planos';

@Component({
  selector: 'bt-raiz',
  imports: [Cabecalho, Rodape, Inicio, Academias, Planos, Atividades, Diferenciais, Comunidade, Aplicativo, Kids, Franquia],
  template: `
    <a class="pular" href="#conteudo">Pular para o conteúdo</a>
    <p class="aviso"><strong>Proposta não oficial</strong> de redesign. O site da Bodytech é <a href="https://www.bodytech.com.br/pt/">bodytech.com.br</a></p>
    <bt-cabecalho />
    <main id="conteudo">
      <bt-inicio />
      <bt-academias />
      <bt-planos />
      <bt-atividades />
      <bt-diferenciais />
      <bt-comunidade />
      <bt-aplicativo />
      <bt-kids />
      <bt-franquia />
    </main>
    <bt-rodape />
  `,
})
export class App {}
