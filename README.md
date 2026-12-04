# Velvet Rose

Um jogo de exploração em pixel art ambientado em um bar burlesco roxo. A personagem pode andar pelo salão, conversar com o barman, visitar o palco, escolher músicas na jukebox e descobrir lembranças.

## Rodar localmente

```sh
npm install
npm run dev
```

Use as setas ou WASD para caminhar. Aproxime-se de um ponto interativo e pressione **E**, ou toque nele. No celular, use o direcional na tela.

Mantenha a tecla ou o direcional pressionado para correr continuamente. A Ester usa os oito quadros de corrida originais, mantém o passo ao virar e volta ao repouso ao soltar. O movimento diagonal tem a mesma velocidade, e os controles param ao abrir um painel ou sair da janela. Use **Espaço** para pular e **Q** para acenar; no celular, use os botões Pular e Acenar. Ambas as roupas têm essas animações.

## Conteúdo

- Músicas da jukebox: RAYE — “Genesis” e Hozier — “Dinner & Diatribes”.
- Três lembranças descobríveis na cabine do salão.
- Sala reservada: a porta à esquerda do salão começa trancada. Somente ao concluir o show, a câmera mostra a fechadura se soltando e a porta abrindo; o barman convida Ester para entrar. Um corredor explorável com luzes e trilha baixa leva a um personagem provisório representando você. Aproxime-se e interaja para o encontro; o pedido acontece pessoalmente. O SVG provisório está isolado em `src/SecretRoom.jsx` para substituir pelo sprite definitivo. Recarregar reinicia o jogo.
- Palco livre: interaja e escolha **Subir ao palco** para uma coreografia de 24 segundos com o figurino atual. O show tem oito poses novas por roupa, entrada, giros no pole central, suspensão, passos, reverência e saída. O final traz a plateia batendo palmas, reações dos funcionários, confetes, brilhos e som de aplausos sintetizado no navegador, com botão para silenciar. Os refletores acompanham o espetáculo, com indicador de progresso e controles discretos. Use Esc ou Encerrar apresentação para sair antes.
- Barman baseado na referência enviada, garçom circulando com bandeja, mesas com clientes e pequenas falas. As entregas e os drinks nas mesas acompanham um ciclo de 24 segundos.
- Camarim explorável: entre pela porta de figurino à direita do salão, caminhe até as roupas e pressione E para vestir. A porta de saída leva de volta ao bar com o look escolhido.
- Ester é a personagem controlável padrão, com as animações originais de repouso, corrida para os dois lados e gestos. No camarim, escolha Ester · Fantasia para vestir a versão com turbante rosa, ou Ester · Padrão para voltar ao visual original. A roupa escolhida acompanha a personagem entre os cômodos.

## Build

```sh
npm run build
```

Para publicar como site estático, use `npm install && npm run build` e a pasta `dist` como diretório de publicação.
