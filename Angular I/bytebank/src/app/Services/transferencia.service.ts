import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transferencia } from '../models/transferenciamodel';

@Injectable({
  providedIn: 'root'
})
export class TransferenciaService {

  private listaTransferencia: any[];
  private url: string = "http://localhost:3000/transferencias";

  constructor(private HttpClient: HttpClient) {

    this.listaTransferencia = [];

  }

  todas(): Observable<Transferencia[]> {
    return this.HttpClient.get<Transferencia[]>(this.url);
  }

  get transferencias() {
    return this.listaTransferencia;
  }

  adicionar(transferencia: Transferencia): Observable<Transferencia> {
    this.hidratar(transferencia);
    return this.HttpClient.post<Transferencia>(this.url,transferencia)
  }

  private hidratar(transferencia: any) {
    transferencia.data = new Date();
  }

}
