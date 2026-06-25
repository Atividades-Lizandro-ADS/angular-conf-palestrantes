import { Component } from '@angular/core';
import { PalestrantesList } from './componentes/palestrantes-list/palestrantes-list';

@Component({
  selector: 'app-root',
  imports: [PalestrantesList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
