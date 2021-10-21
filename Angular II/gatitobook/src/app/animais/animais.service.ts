import { environment } from './../../environments/environment';
import { TokenService } from './../autenticacao/token.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Animais, Animal } from './animais';
import { catchError, mapTo, switchMap } from 'rxjs/operators';
import { of, throwError } from 'rxjs';

const API = environment.apiURL;
const NOT_MODIFIED = '304';

@Injectable({
  providedIn: 'root',
})
export class AnimaisService {
  constructor(private http: HttpClient, private tokenService: TokenService) { }

  listaDoUsuario(emailUsuario: string): Observable<Animais> {
    return this.http.get<Animais>(`${API}/animais?email=${emailUsuario}`);
  }

  buscarPorId(id: number) {
    return this.http.get<Animais>(`${API}/animais?id=${id}`);
  }

  excluiAnimal(id: number): Observable<Animal> {
    return this.http.delete<Animal>(`${API}/animais/${id}`);
  }

  async curtir(id: number): Promise<Observable<Animais>> {
    //   fetch(`${API}/animais/${id}`,{
    //     headers: <any> {
    //       "Content-Type": "application/json",
    //     },
    //     method: 'PUT',
    //     body: JSON.stringify({likes: 99444})

    // })

    let resultRequest = await this.http
      .get<Animal>(`${API}/animais/${id}`)
      .toPromise();
    resultRequest.likes++;

    return this.http
      .put(`${API}/animais/${id}`, resultRequest, { observe: 'response' })
      .pipe(
        switchMap((o) => {
          return this.buscarPorId(id);
        })
      );

    // return this.http
    //   .put(`${API}/animais/${0}`, {}, { observe: 'response' })
    //   .pipe(
    //     mapTo(true),
    //     catchError((e) => {
    //       return e.status === NOT_MODIFIED ? of(false) : throwError(e);
    //     })
    //   );
  }

  upload(descricao: string, permiteComentario: boolean, arquivo: File) {

      const formData = new FormData();
      formData.append("description" , descricao)
      formData.append("allowComments" , permiteComentario ? "true" : "false")
      formData.append("imageFile", arquivo);

      this.http.post(`${API}/photos/upload`, formData,{ observe: 'events', reportProgress: true})

  }


}
