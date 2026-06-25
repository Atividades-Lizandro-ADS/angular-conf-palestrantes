import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Palestrante } from '../interfaces/palestrante';

const API = 'http://localhost:3001/api/palestrantes';

@Injectable({ providedIn: 'root' })
export class PalestranteService {
  private http = inject(HttpClient);

  buscarPalestrantes(): Observable<Palestrante[]> {
    return this.http.get<Palestrante[]>(API);
  }
}
