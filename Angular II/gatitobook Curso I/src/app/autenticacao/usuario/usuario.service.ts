import { Usuario } from './usuario';
import { TokenService } from './../token.service';
import { Injectable } from '@angular/core';
import jwtDecode from 'jwt-decode';
import { BehaviorSubject, observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private userSubject = new BehaviorSubject<Usuario>({});

  constructor(private tokenService: TokenService) {
    if (this.tokenService.possuiToken()) {
      this.decodeJWT();
    }
  }

  private decodeJWT() {
    const token = this.tokenService.retornaToken();
    const user = jwtDecode(token) as Usuario;
    this.userSubject.next(user); // quando chamado, todos que se inscreveram nessa funçaõ, recebem o novo usuário
  }

   retornaUsuario() {
    return this.userSubject.asObservable(); // para bloquer atualizações no objeto, se comportar como get
  }

   salvaToken(token: string) {
    this.tokenService.salvarToken(token);
    this.decodeJWT(); // Decodifica e envia para todos
  }

  logout(){
    this.tokenService.excluiToken();
    this.userSubject.next({});
  }

  estalogado(){
    return this.tokenService.possuiToken();
  }
}
