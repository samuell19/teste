# Velvet Rose

Um jogo de exploração em pixel art ambientado em um bar burlesco roxo. A personagem pode andar pelo salão, conversar com o barman, visitar o palco, escolher músicas na jukebox e descobrir lembranças.

## Rodar localmente

```sh
npm install
npm run dev
```

Use as setas ou WASD para caminhar. Aproxime-se de um ponto interativo e pressione **E**, ou toque nele. No celular, use o direcional na tela.

## Conteúdo

- Músicas da jukebox: RAYE — “Genesis” e Hozier — “Dinner & Diatribes”.
- Três lembranças descobríveis na cabine do salão.
- Barman com drinks animados e palco burlesco com pole dance.
- A personagem atual é um sprite provisório. Quando o sprite definitivo chegar, substitua o desenho em `GirlSprite` no arquivo `src/BarGame.jsx`.

## Build

```sh
npm run build
```

Para publicar como site estático, use `npm install && npm run build` e a pasta `dist` como diretório de publicação.
