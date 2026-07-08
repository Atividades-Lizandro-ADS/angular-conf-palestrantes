import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Palestrante } from '../interfaces/palestrante';

const API = 'http://localhost:3001/api/palestrantes';
const API_ERRO = 'http://localhost:3001/api/erro';
const EMPRESA = 'Globo';

@Injectable({ providedIn: 'root' })
export class PalestranteService {
  private http = inject(HttpClient);

  buscarTodosPalestrantes(): Observable<Palestrante[]> {
    return this.http.get<Palestrante[]>(API);
  }

  buscarPalestrantes(empresa: string = EMPRESA): Observable<Palestrante[]> {
    return this.http.get<Palestrante[]>(API).pipe(
      tap(palestrantes => console.log(`${palestrantes.length} palestrante(s) recebido(s) da API.`)),
      map(palestrantes => palestrantes.filter(p => p.empresa === empresa)),
      catchError((erro: HttpErrorResponse) => {
        console.error('Falha ao buscar palestrantes.', erro);
        return of<Palestrante[]>([]);
      }),
    );
  }

  buscarPalestrantesPorNome(nome: string): Observable<Palestrante[]> {
    const params = new HttpParams().set('campo', 'nome').set('valor', nome);
    return this.http.get<Palestrante[]>(API, { params }).pipe(
      tap(palestrantes => console.log(`${palestrantes.length} palestrante(s) recebido(s) da API (busca por nome: "${nome}").`)),
      catchError((erro: HttpErrorResponse) => {
        console.error('Falha ao buscar palestrantes por nome.', erro);
        return of<Palestrante[]>([]);
      }),
    );
  }

  buscarPalestrantesFalha(): Observable<Palestrante[]> {
    return this.http.get<Palestrante[]>(API_ERRO).pipe(
      tap(palestrantes => console.log(`${palestrantes.length} palestrante(s) recebido(s) da API.`)),
      map(palestrantes => palestrantes.filter(p => p.empresa === EMPRESA)),
      catchError((erro: HttpErrorResponse) => {
        console.error('Falha na requisição da api.', erro);
        return of<Palestrante[]>([]);
      }),
    );
  }
}
