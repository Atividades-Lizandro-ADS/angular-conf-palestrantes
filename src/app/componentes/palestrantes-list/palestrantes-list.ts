import { Component, OnInit, inject, signal } from '@angular/core';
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

  palestrantes = signal<Palestrante[]>([]);

  ngOnInit(): void {
    this.palestranteService.buscarPalestrantes().subscribe(data => {
      this.palestrantes.set(data);
    });
  }
}
