import { Component } from '@angular/core';
import { Foto } from '../comum/foto';

@Component({
  selector: 'bt-aplicativo',
  imports: [Foto],
  template: `
    <section class="secao secao--colada" aria-labelledby="t-app">
      <div class="miolo">
        <div class="app">
          <div>
            <h2 id="t-app">Sua academia no celular</h2>
            <p>Agende aulas, veja a grade e renove o plano pelo aplicativo.</p>
            <div class="app__lojas">
              <a href="https://apps.apple.com/us/app/bodytech-academia/id1659429085"><img src="img/app-store.png" alt="Baixar na App Store" width="168" height="56"></a>
              <a href="https://play.google.com/store/search?q=bodytech%20academia&amp;c=apps"><img src="img/google-play.png" alt="Baixar no Google Play" width="168" height="56"></a>
            </div>
          </div>
          <img class="app__celulares" btFoto="app-celulares" alt="Dois celulares com telas do aplicativo Bodytech">
        </div>
      </div>
    </section>
  `,
})
export class Aplicativo {}
