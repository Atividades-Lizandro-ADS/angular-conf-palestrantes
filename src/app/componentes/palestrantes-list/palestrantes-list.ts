import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PalestranteService } from '../../services/palestrante';
import { Palestrante } from '../../interfaces/palestrante';
import { PalestrantesCard } from '../palestrantes-card/palestrantes-card';

@Component({
  selector: 'app-palestrantes-list',
  imports: [PalestrantesCard],
  templateUrl: './palestrantes-list.html',
  styleUrl: './palestrantes-list.scss',
})
export class PalestrantesList implements OnInit {
  private palestranteService = inject(PalestranteService);
  private destroyRef = inject(DestroyRef);

  palestrantes = signal<Palestrante[]>([]);

  ngOnInit(): void {
    this.palestranteService.buscarPalestrantes('Nubank')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(data => {
        this.palestrantes.set(data);
      });
  }
}
