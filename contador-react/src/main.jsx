// src/main.jsx

// 1. Importa as bibliotecas principais do React.
// 'React' é a biblioteca principal que entende como criar componentes.
import React from 'react'
// 'ReactDOM' (React DOM) é a biblioteca que sabe como "desenhar" os componentes
// do React na tela do navegador (o DOM - Document Object Model).
import ReactDOM from 'react-dom/client'

// 2. Importa seu componente principal.
// O './App.jsx' é o arquivo que você criou (nosso próximo passo).
// Note que o 'App' vem com 'A' maiúsculo. Isso é uma convenção do React
// para diferenciar componentes (como <App />) de tags HTML normais (como <div>).
import App from './App.jsx'

// 3. Importa os estilos globais.
// Este CSS será aplicado a TUDO na sua página (como a cor de fundo).
import './index.css'

// 4. Inicia a aplicação!
// Esta é a linha mais importante. Vamos quebrá-la:
//
// a) document.getElementById('root')
//    Procura no arquivo 'public/index.html' por um elemento com o ID 'root'.
//    (Pode olhar lá, você verá <div id="root"></div>).
//
// b) ReactDOM.createRoot(...)
//    Diz ao React para "assumir o controle" daquela div 'root'.
//    Tudo dentro dela será gerenciado pelo React.
//
// c) .render(...)
//    É o comando para "desenhar".
//
// d) <React.StrictMode>
//    É um "modo de segurança" do React. Ele ajuda a encontrar bugs
//    no seu código. Não afeta o visual, é apenas para desenvolvimento.
//
// e) <App />
//    Aqui está! Você diz ao React: "Por favor, pegue meu componente 'App'
//    e desenhe ele dentro da 'root'".
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)