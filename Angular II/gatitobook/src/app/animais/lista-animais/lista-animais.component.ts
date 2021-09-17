import { Usuario } from './../../autenticacao/usuario/usuario';
import { AnimaisService } from './../animais.service';
import { UsuarioService } from 'src/app/autenticacao/usuario/usuario.service';
import { Component, OnInit } from '@angular/core';
import { Animais } from '../animais';

@Component({
  selector: 'app-lista-animais',
  templateUrl: './lista-animais.component.html',
  styleUrls: ['./lista-animais.component.css'],
})
export class ListaAnimaisComponent implements OnInit {
  animais!: Animais;

  constructor(
    private usuarioService: UsuarioService,
    private animaisService: AnimaisService
  ) {}

  ngOnInit(): void {

    this.usuarioService.retornaUsuario().subscribe((usuario) => {
      const userEmail = usuario.email ?? '';
       this.animaisService.listaDoUsuario(userEmail).subscribe((animais) => {
          this.animais=(animais)
      });

    });

  }
}
