import { merge, Subscription } from 'rxjs';
import { AcoesService } from './acoes.service';
import { Acoes, Acao } from './modelo/acoes';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { tap } from 'rxjs/internal/operators/tap';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs/operators';

const ESPERADIGITACAO = 300;

@Component({
  selector: 'app-acoes',
  templateUrl: './acoes.component.html',
  styleUrls: ['./acoes.component.css'],
})
export class AcoesComponent /*implements OnInit, OnDestroy*/ {
  acoesInput = new FormControl();

  todasAcoes$ = this.acaoService.getAcoes().pipe(tap(()=> console.log("Fluxo Inicial")));

  filtroPeloInput$ = this.acoesInput
  .valueChanges
  .pipe(
    debounceTime(ESPERADIGITACAO), // Aguardar tempo
    tap(()=> console.log("fluxo de filtro")),
    tap(console.log),
    filter((valordigitado)=> valordigitado.length >= 3 || !valordigitado.length),
    distinctUntilChanged(), // Não faz requisições com termos repetidos
    switchMap(valordigitado => this.acaoService.getAcoes(valordigitado)))

  acoes$ = merge(this.todasAcoes$,this.filtroPeloInput$)

  //acoes: Acoes;
  // private subscription: Subscription;

  constructor(private acaoService: AcoesService) { }

  // ngOnInit() {

  //   this.subscription = this.acaoService.getAcoes()
  //     .subscribe(result => this.acoes = result);

  // }

  // ngOnDestroy() { // Destroi o subscription quando terminar a requisição, evitando "vazamento de memória"
  //   this.subscription.unsubscribe();
  // }

}
