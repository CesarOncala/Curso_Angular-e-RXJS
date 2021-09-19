import { switchMap } from 'rxjs/operators';
import { Usuario } from './../../autenticacao/usuario/usuario';
import { AnimaisService } from './../animais.service';
import { UsuarioService } from 'src/app/autenticacao/usuario/usuario.service';
import { Component, OnInit } from '@angular/core';
import { Animais } from '../animais';
import { Observable } from 'rxjs/internal/Observable';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-lista-animais',
  templateUrl: './lista-animais.component.html',
  styleUrls: ['./lista-animais.component.css'],
})
export class ListaAnimaisComponent implements OnInit {
  //animais$!: Observable<Animais>;
  animais!: Animais

  constructor(
    private activadedRoute: ActivatedRoute
  ) // private usuarioService: UsuarioService,
  // private animaisService: AnimaisService
  {}

  ngOnInit(): void {


    this.activadedRoute.params.subscribe(result=>{
      this.animais = this.activadedRoute.snapshot.data['animais'];
    })

    //  this.animais$ = this.usuarioService.retornaUsuario().pipe(
    //     switchMap((user)=>{
    //       const userEmail = user.email ?? "";
    //       return this.animaisService.listaDoUsuario(userEmail)
    //     })
    //   )
  }
}
