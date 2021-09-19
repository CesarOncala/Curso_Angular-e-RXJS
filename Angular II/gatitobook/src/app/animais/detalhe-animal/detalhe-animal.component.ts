import { AnimaisService } from './../animais.service';
import { Component, OnInit } from '@angular/core';
import { Animal } from '../animais';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-detalhe-animal',
  templateUrl: './detalhe-animal.component.html',
  styleUrls: ['./detalhe-animal.component.css'],
})
export class DetalheAnimalComponent implements OnInit {
  animalid!: number;
  animal$!: Observable<Array<Animal>>;

  constructor(
    private animaisService: AnimaisService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.animalid = this.activatedRoute.snapshot.params.animalid;
    this.animal$ = this.animaisService.buscarPorId(this.animalid);
  }

  curtir() {
    // .subscribe((curtida)=>{
    //   if(curtida){
    this.animaisService.curtir(this.animalid).then((o) => {
      this.animal$ = o;
    });
    //   }
    // })
  }

  excluir() {
    this.animaisService.excluiAnimal(this.animalid).subscribe(
      () => {
        this.router.navigate(['/animais/']);
      },
      (e) => console.log(e)
    );
  }
}
