import { TransferenciaService } from './../Services/transferencia.service';
import { Component, Input, OnInit } from '@angular/core';
import { Transferencia } from '../models/transferenciamodel';

@Component({
  selector: 'app-extrato',
  templateUrl: './extrato.component.html',
  styleUrls: ['./extrato.component.scss']
})
export class ExtratoComponent implements OnInit {

  @Input() transferencias: any[] = [];

  constructor(private service: TransferenciaService){};

  ngOnInit(): void {
      this.service.todas().subscribe((result: Transferencia[])=>{

        console.table(result);
        this.transferencias = result;

      })
  }

}
