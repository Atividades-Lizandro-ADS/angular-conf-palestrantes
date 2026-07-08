import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { PalestranteService } from '../../services/palestrante';
import { PalestrantesCard } from '../palestrantes-card/palestrantes-card';
import { InputBusca } from '../input-busca/input-busca';

@Component({
  selector: 'app-palestrantes-busca',
  imports: [PalestrantesCard, InputBusca],
  templateUrl: './palestrantes-busca.html',
  styleUrl: './palestrantes-busca.scss',
})
export class PalestrantesBusca {
  private palestranteService = inject(PalestranteService);

  termoBusca = signal('');

  palestrantes = toSignal(
    toObservable(this.termoBusca).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(termo => this.palestranteService.buscarPalestrantesPorNome(termo)),
    ),
    { initialValue: [] },
  );
}
