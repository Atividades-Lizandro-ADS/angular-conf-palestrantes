import { Component, model } from '@angular/core';

@Component({
  selector: 'app-input-busca',
  imports: [],
  templateUrl: './input-busca.html',
  styleUrl: './input-busca.scss',
})
export class InputBusca {
  termo = model('');

  aoDigitar(event: Event): void {
    this.termo.set((event.target as HTMLInputElement).value);
  }
}
