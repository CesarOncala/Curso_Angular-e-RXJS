import { environment } from './../../../environments/environment';
import { observable, Observable } from 'rxjs';
import { NovoUsuario } from './novo-usuario';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

const API = environment.apiURL;

@Injectable({
  providedIn: 'root'
})
export class NovoUsuarioService {

  constructor(private http: HttpClient) { }

  cadastraNovoUsuario(novo: NovoUsuario) {
    return this.http.post(`${API}/users/`, novo)
  }

  verificaUsuarioExiste(nome: string) {
    return this.http.get(`${API}/users?userName=${nome}`)
  }

}
