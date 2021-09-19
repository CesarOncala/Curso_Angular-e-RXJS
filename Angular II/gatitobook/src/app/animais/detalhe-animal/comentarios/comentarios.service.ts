import { Comentario, Comentarios } from './comentarios';
import { HttpClient } from '@angular/common/http';
import { environment } from './../../../../environments/environment';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

const API = environment.apiURL;

@Injectable({
  providedIn: 'root'
})
export class ComentariosService {

  constructor(private http: HttpClient) { }

  buscaComentario(id: number): Observable<Comentarios>{

    return this.http.get<Comentarios>(`${API}/Comments?petId=${id}`)

  }

  incluiComentario(id: number, commentText: string): Observable<Comentario>{
     return this.http.post<Comentario>(`${API}/Comments/`,{text: commentText, petId: id})
  }



}
