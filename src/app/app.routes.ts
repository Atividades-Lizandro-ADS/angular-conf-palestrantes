import { Routes } from '@angular/router';
import { PalestrantesList } from './componentes/palestrantes-list/palestrantes-list';
import { PalestrantesErro } from './componentes/palestrantes-erro/palestrantes-erro';

export const routes: Routes = [
  { path: '', component: PalestrantesList },
  { path: 'erro', component: PalestrantesErro },
  { path: '**', redirectTo: '' },
];
