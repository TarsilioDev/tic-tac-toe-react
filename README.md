# Jogo da Velha (tic-tac-toe-react)

Aplicação React para dois jogadores. O componente `Board` controla o estado e as regras da partida; o componente `Square` representa uma casa e recebe por props o valor a exibir e a função de clique.

## Tecnologias utilizadas

- React 18
- JavaScript (ES6+) e JSX
- CSS
- Vite

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (já vem com o Node.js)
- Git

## Como executar

```bash
git clone https://github.com/SEU-USUARIO/tic-tac-toe-react.git
cd tic-tac-toe-react
npm install
npm run dev
```

Abra no navegador o endereço informado pelo Vite (normalmente `http://localhost:5173`).

## Funcionalidades

- Tabuleiro 3x3 com todas as casas vazias no início
- X começa; os jogadores se alternam a cada jogada válida
- Casas ocupadas não podem ser sobrescritas
- Identificação de vitória (3 linhas, 3 colunas e 2 diagonais)
- Identificação de empate
- Bloqueio de jogadas após o fim da partida
- Botão **Novo Jogo** para reiniciar

## Estudante

**SEU NOME COMPLETO**

## Versão online

Para publicar o jogo como site:

- **Vercel:** importe o repositório em vercel.com e clique em *Deploy*.
- **GitHub Pages:** rode `npm run deploy` e, em *Settings → Pages*, escolha a branch `gh-pages`.

Também há uma versão em arquivo único, que roda direto no navegador sem instalar nada: `public/jogo-da-velha.html` (abra o arquivo com dois cliques, é preciso internet para carregar o React).

Link do site (preencha depois de publicar): https://SEU-USUARIO.github.io/tic-tac-toe-react/
