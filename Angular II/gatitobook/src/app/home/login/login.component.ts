import { AutenticacaoService } from './../../autenticacao/autenticacao.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  user: string = "";
  password: string = "";

  constructor(private authService: AutenticacaoService, private router: Router) { }

  ngOnInit(): void {
  }

  login() {

    this.authService.autenticar(this.user, this.password).subscribe(result=>{
        console.log(result);

        // this.router.navigateByUrl("animais")
        this.router.navigate(["animais"])

    },
    error=>{
       alert("Credenciais Inválidas!")
    });
  }
}
