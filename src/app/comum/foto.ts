import { computed, Directive, input } from '@angular/core';
import { FOTOS, NomeFoto } from '../dados/fotos';

/** Uso: <img btFoto="aula-yoga" alt="">. Preenche endereço e medidas, sem cortar a foto. */
@Directive({
  selector: 'img[btFoto]',
  host: {
    '[attr.loading]': 'urgente() ? null : "lazy"',
    '[attr.width]': 'medidas()[0]',
    '[attr.height]': 'medidas()[1]',
    '[src]': '"fotos/" + btFoto() + ".webp"',
  },
})
export class Foto {
  readonly btFoto = input.required<NomeFoto>();
  readonly urgente = input(false);
  protected readonly medidas = computed(() => FOTOS[this.btFoto()]);
}
