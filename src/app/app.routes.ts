import { Routes } from '@angular/router';
import { PalestrantesList } from './componentes/palestrantes-list/palestrantes-list';
import { PalestrantesErro } from './componentes/palestrantes-erro/palestrantes-erro';
import { PalestrantesBusca } from './componentes/palestrantes-busca/palestrantes-busca';

export const routes: Routes = [
  { path: '', component: PalestrantesList },
  { path: 'erro', component: PalestrantesErro },
  { path: 'busca', component: PalestrantesBusca },
  { path: '**', redirectTo: '' },
];
