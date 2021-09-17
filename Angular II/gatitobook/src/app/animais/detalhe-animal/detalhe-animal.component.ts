import { AnimaisService } from './../animais.service';
import { Component, OnInit } from '@angular/core';
import { Animal } from '../animais';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-detalhe-animal',
  templateUrl: './detalhe-animal.component.html',
  styleUrls: ['./detalhe-animal.component.css']
})
export class DetalheAnimalComponent implements OnInit {

  animalid!: number;
  animal$!: Observable<Array<Animal>>;

  constructor(private animaisService: AnimaisService,
    private activatedRoute: ActivatedRoute) { }

   ngOnInit(): void {
    this.animalid = this.activatedRoute.snapshot.params.animalid;
    this.animal$ = this.animaisService.buscarPorId(this.animalid);
  }

}
