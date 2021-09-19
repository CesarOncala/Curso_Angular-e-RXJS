import { switchMap, take } from 'rxjs/operators';
import { UsuarioService } from './../../autenticacao/usuario/usuario.service';
import { AnimaisService } from './../animais.service';
import { Injectable } from '@angular/core';
import {
  Router, Resolve,
  RouterStateSnapshot,
  ActivatedRouteSnapshot
} from '@angular/router';
import { Observable, of } from 'rxjs';
import { Animais } from '../animais';

@Injectable({
  providedIn: 'root'
})

// Adiantar a busca por algo, no momento que é solicitado a rota
export class ListaAnimaisResolver implements Resolve<Animais> {

  constructor(private animaisService: AnimaisService
    , private usuarioService: UsuarioService
    ) {}

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Animais> {
    return this.usuarioService.retornaUsuario().pipe
    ( // Converter o fluxo de usuario para o de animais
      switchMap((usuario)=>{
          const userEmail = usuario.email ?? "";
          return this.animaisService.listaDoUsuario(userEmail)
      }),
      take(1)
    )
  }
}
