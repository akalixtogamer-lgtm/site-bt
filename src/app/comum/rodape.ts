import { Component } from '@angular/core';
import { OFICIAL } from '../dados/site';

@Component({
  selector: 'bt-rodape',
  template: `
    <footer class="rodape">
      <div class="miolo">
        <div class="rodape__grade">
          <img src="img/logo-negativa.svg" alt="Bodytech" width="162" height="60">
          @for (grupo of grupos; track grupo.titulo) {
            <nav [attr.aria-label]="grupo.titulo">
              <h2>{{ grupo.titulo }}</h2>
              @for (link of grupo.links; track link[0]) {
                <a [href]="link[1]">{{ link[0] }}</a>
              }
            </nav>
          }
        </div>
        <p class="rodape__nota">Estudo de design sem vínculo com a Bodytech. Marca, fotos e nomes de programas pertencem à empresa. Informações consultadas no site oficial em dezembro de 2026. Esta página não coleta dados nem usa cookies.</p>
      </div>
    </footer>
  `,
})
export class Rodape {
  protected readonly grupos = [
    { titulo: 'Atendimento', links: [['Contato', OFICIAL + 'contato/'], ['Dúvidas frequentes', OFICIAL + 'faq/'], ['Trabalhe conosco', OFICIAL + 'trabalhe-conosco/']] },
    { titulo: 'Redes', links: [['Instagram', 'https://www.instagram.com/bt_bodytech/'], ['TikTok', 'https://www.tiktok.com/@redebodytech'], ['LinkedIn', 'https://www.linkedin.com/company/bodytech-company']] },
  ];
}
