import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Lugar } from './lugar';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Service()
export class LugarService {

    apiUrl: string = environment.apiUrl + '/lugares';

    http = inject(HttpClient);

    constructor() {

    }

    salvar(lugar: Lugar) {
        return this.http.post<Lugar>(this.apiUrl, lugar);
    }

    obterTodos() {
        return this.http.get<Lugar[]>(this.apiUrl);
    }

    filtrar(nome: string, categoria: string) : Observable<Lugar[]> {
      let params = new HttpParams();

      if (nome) {
        params = params.set('nome_like', nome);
      }

      if (categoria && categoria != '-1') {
        params = params.set('categoria', categoria);
      }

      return this.http.get<Lugar[]>(this.apiUrl, { params: params });
    }
}
