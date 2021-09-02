import { Transferencia } from './../models/transferenciamodel';
import { TransferenciaService } from './../Services/transferencia.service';
import { Component, Output } from "@angular/core";
import { EventEmitter } from "@angular/core";
import { Router } from '@angular/router';

@Component({
  selector: "app-nova-transferencia",
  templateUrl: "./nova-transferencia.component.html",
  styleUrls: ["./nova-transferencia.component.scss"]
})

export class NovaTransferenciaComponent {

  @Output() aoTransferir = new EventEmitter<any>(); // Criando um evento de saída

  valor: number;
  destino: number;

  /**
   *
   */
  constructor(private service: TransferenciaService, private router: Router) { }

  transferir() {
    const object: Transferencia = { valor: this.valor, destino: this.destino };

    this.service.adicionar(object).subscribe(result => {
      console.log(result);

        this.router.navigateByUrl('extrato')

    }, error => {
        console.error(error)
    });
    // this.aoTransferir.emit() // Transmitir um objeto para o output

  }


}
