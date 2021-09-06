import { Injectable } from '@angular/core';
const KEY = 'token';
@Injectable({
  providedIn: 'root',
})
export class TokenService {
  retornaToken(): string {
    return localStorage.getItem(KEY) ?? '';
  }

  salvarToken(token: string): void {
    localStorage.setItem(KEY, token);
  }

  excluiToken(): void {
    localStorage.removeItem(KEY);
  }

  possuiToken(){
      return !! this.retornaToken();
  }
}
