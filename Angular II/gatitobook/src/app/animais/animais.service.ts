import { environment } from './../../environments/environment';
import { TokenService } from './../autenticacao/token.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Animais, Animal } from './animais';

const API = environment.apiURL;

@Injectable({
  providedIn: 'root'
})
export class AnimaisService {

  constructor(private http : HttpClient, private tokenService: TokenService) { }


  listaDoUsuario(emailUsuario:string): Observable<Animais>{

    return this.http.get<Animais>(`${API}/animais?email=${emailUsuario}`)
  }

  buscarPorId(id:number){
    return this.http.get<Animais>(`${API}/animais?id=${id}`)

  }

}
