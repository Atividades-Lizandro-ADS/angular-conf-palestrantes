import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PalestranteService } from '../../services/palestrante';
import { Palestrante } from '../../interfaces/palestrante';
import { PalestrantesCard } from '../palestrantes-card/palestrantes-card';

@Component({
  selector: 'app-palestrantes-erro',
  imports: [PalestrantesCard],
  templateUrl: './palestrantes-erro.html',
  styleUrl: './palestrantes-erro.scss',
})
export class PalestrantesErro implements OnInit {
  private palestranteService = inject(PalestranteService);
  private destroyRef = inject(DestroyRef);

  palestrantes = signal<Palestrante[]>([]);
  carregando = signal(true);

  ngOnInit(): void {
    this.palestranteService.buscarPalestrantesFalha()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(data => {
        this.palestrantes.set(data);
        this.carregando.set(false);
      });
  }
}
