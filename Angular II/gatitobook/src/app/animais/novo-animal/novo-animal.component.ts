import { Router } from '@angular/router';
import { AnimaisService } from './../animais.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { HttpEvent, HttpEventType } from '@angular/common/http';

@Component({
  selector: 'app-novo-animal',
  templateUrl: './novo-animal.component.html',
  styleUrls: ['./novo-animal.component.css']
})
export class NovoAnimalComponent implements OnInit {

  formularioAnimal!: FormGroup;
  file!: File;
  preview!: string
  percentualConcluido = 0

  constructor(private animaisService: AnimaisService,
    private formBuilder: FormBuilder,
    private route: Router
  ) { }

  ngOnInit(): void {
    this.formularioAnimal = this.formBuilder.group({
      file: ['', Validators.required],
      description: ['', Validators.maxLength(300)],
      allowComments: [true]

    })
  }

  upload() {

    const allowcComments = this.formularioAnimal.get('allowComments')?.value ?? false;
    const description = this.formularioAnimal.get('description')?.value ?? "";

    alert("oi")

    // this.animaisService
      // .upload(description, allowcComments, this.file)
      // .pipe(finalize((a:any) => {

      //   this.route.navigate(['animais'])
      //   return

      // }))
      // .subscribe((event: HttpEvent<any>) => {
      //   if (event.type === HttpEventType.UploadProgress) {
      //     const total = event.total ?? 1
      //     this.percentualConcluido = Math.round(100 * (event.loaded / total))
      //   }
      // }, (erro: any) => console.log(erro));

  }

  gravaArquivo(arquivo: any): void {
    const [file] = arquivo?.files;
    this.file = file;
    const reader = new FileReader();

    reader.onload = (event: any) => {
      this.preview = event?.target.result;
    }

    reader.readAsDataURL(file);

  }




}
