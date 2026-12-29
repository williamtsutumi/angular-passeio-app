import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Categoria } from './categoria';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Service()
export class CategoriaService {

    apiUrl: string = environment.apiUrl + '/categorias';
    http: HttpClient = inject(HttpClient);

    constructor() {

    }

    salvar(categoria: Categoria) : Observable<Categoria>{
        return this.http.post<Categoria>(this.apiUrl, categoria);
    }

    obterTodas() : Observable<Categoria[]>{
        return this.http.get<Categoria[]>(this.apiUrl);
    }
}
