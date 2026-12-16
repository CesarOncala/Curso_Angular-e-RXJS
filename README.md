# Cursos de Angular e RxJS (Alura)

Coletânea de projetos de estudo feitos durante cursos de Angular e RxJS da Alura. São três aplicações Angular (versões 10 e 12) com TypeScript, consumindo APIs locais.

> 🇺🇸 English version below.

## Conteúdo

- **Angular I / bytebank**: app de transferências bancárias. Formulário de nova transferência, tela de extrato, rotas e um serviço com `HttpClient` que lê e grava em um `json-server` (`dados/db.json`).
- **Angular II / gatitobook**: rede social de fotos de gatos. Cadastro de usuário com validadores customizados (síncronos e assíncronos), login com JWT guardado no `localStorage`, interceptor HTTP, guards de rota, resolver, módulos com lazy loading, upload de fotos e comentários. O backend é simulado com `json-server-auth`.
- **Operadores Rxjs / byte-bank-broker**: app de corretora com busca de ações usando `debounceTime`, `filter`, `distinctUntilChanged`, `switchMap` e `merge`, além de login, guard, interceptor e cadastro de portfólio. Acompanha a API Node.js/Express do curso (pasta `api`), com SQLite e JWT.
- A pasta `Angular II` também contém dois `.zip` com o código de aulas de formulários.

## Tecnologias

Angular 10/12 · TypeScript · RxJS · Angular Forms · json-server · Node.js · Express · SQLite

## Como rodar

Cada pasta é um projeto independente. Exemplo com o bytebank:

```bash
cd "Angular I/bytebank"
npm install
npx json-server --watch dados/db.json   # API em http://localhost:3000
npm start                               # em outro terminal: http://localhost:4200
```

gatitobook:

```bash
cd "Angular II/gatitobook"
npm install
npx json-server-auth db.json --port 3000
npm start
```

byte-bank-broker (API + front):

```bash
cd "Operadores Rxjs/api" && npm install && npm start            # http://localhost:3000
cd "Operadores Rxjs/byte-bank-broker" && npm install && npm start
```

---

## 🇺🇸 English

Study projects from Alura's Angular and RxJS courses: **bytebank** (bank transfers app with a json-server API), **gatitobook** (cat photo social network with JWT auth, interceptors, guards, resolvers, lazy-loaded modules and custom form validators) and **byte-bank-broker** (stock search built with RxJS operators such as `debounceTime` and `switchMap`, plus the course's Node.js/Express API). Built with Angular 10/12, TypeScript and RxJS.

To run a project, `cd` into its folder, run `npm install`, start its API (`npx json-server --watch dados/db.json`, `npx json-server-auth db.json --port 3000`, or `npm start` inside `Operadores Rxjs/api`) and then `npm start` to serve the Angular app at http://localhost:4200.
