// src/App.jsx

// Importa o 'React' e os 'Hooks' (ganchos) que vamos usar.
// Hooks são funções especiais do React que começam com 'use'.
// - useState: Usado para criar uma "variável de estado" (uma memória para o componente).
// - useEffect: Usado para executar "efeitos colaterais" (ações que acontecem
//              DEPOIS que o componente é desenhado na tela, como salvar dados).
import React, { useState, useEffect } from 'react';

// Importa os estilos que SÓ se aplicam a este componente.
import './App.css';

// Um componente React é apenas uma função JavaScript que retorna JSX (HTML + JS).
function App() {

  // --- SEÇÃO 1: ESTADO (A "MEMÓRIA" DO COMPONENTE) ---
  
  // Criamos o estado 'count'.
  // 'count' é a variável que guarda o valor (começa com 0).
  // 'setCount' é a ÚNICA função que você deve usar para ATUALIZAR o 'count'.
  // (Você nunca deve fazer 'count = count + 1'. Isso não funciona no React).
  const [count, setCount] = useState(0);

  // Criamos o estado 'isVisible' para controlar as explicações.
  // Começa como 'true' (visível).
  const [isVisible, setIsVisible] = useState(true);
  
  // Criamos o estado 'isDarkMode'.
  // Aqui, passamos uma FUNÇÃO para o useState. Isso é uma otimização.
  // Esta função só roda UMA VEZ, quando o componente é criado.
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // 1. Tenta ler o valor 'isDarkMode' do localStorage (memória do navegador).
    const savedMode = localStorage.getItem('isDarkMode');
    // 2. Se encontrou um valor salvo...
    if (savedMode) {
      // ...converte o texto salvo (ex: "true") de volta para um booleano (true).
      return JSON.parse(savedMode);
    }
    // 3. Se não encontrou nada, usa 'false' (Modo Claro) como padrão.
    return false;
  });

  // --- SEÇÃO 2: EFEITOS COLATERAIS (AÇÕES PÓS-RENDERIZAÇÃO) ---

  // Este 'useEffect' observa o estado 'isDarkMode'.
  useEffect(() => {
    // AÇÃO 1: Salva a preferência do usuário no navegador.
    // 'JSON.stringify' converte o valor (ex: true) em texto (ex: "true").
    localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
    
    // AÇÃO 2: Modifica o <body> (o HTML fora do React).
    // É assim que o 'body.dark-mode' do 'index.css' é ativado!
    if (isDarkMode) {
      // Se o modo escuro estiver ativo, ADICIONA a classe 'dark-mode' ao body.
      document.body.classList.add('dark-mode');
    } else {
      // Se estiver inativo, REMOVE a classe 'dark-mode' do body.
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]); // O "Array de Dependências". Isso é CRUCIAL.
                    // Ele diz ao React: "Só execute este efeito se o valor
                    // de 'isDarkMode' tiver MUDADO."
                    // Sem isso, o efeito rodaria a cada clique de botão.

  // --- SEÇÃO 3: MANIPULADORES DE EVENTO (As "Receitas" dos Botões) ---
  
  // Estas são as funções que serão chamadas pelos 'onClick' dos botões.

  // Incrementa: Pega o valor ATUAL de 'count' e define o NOVO valor como 'count + 1'.
  const handleIncrement = () => setCount(count + 1);

  // Decrementa: Pega o valor ATUAL e define o NOVO como 'count - 1'.
  const handleDecrement = () => setCount(count - 1);

  // Alterna Visibilidade: Pega o valor ATUAL de 'isVisible' e define o NOVO
  // como o OPOSTO. O '!' é o operador "NÃO" (NOT).
  // Se for 'true', vira 'false'. Se for 'false', vira 'true'.
  const handleToggleVisibility = () => setIsVisible(!isVisible);

  // Alterna Tema: Mesma lógica, inverte o valor de 'isDarkMode'.
  const handleToggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // --- SEÇÃO 4: RENDERIZAÇÃO (O que aparece na tela) ---
  
  // O 'return' da função é o que será desenhado.
  return (
    // A div principal.
    // A classe dela é DINÂMICA. É sempre 'App',
    // mas SE 'isDarkMode' for 'true', ela TAMBÉM recebe 'dark-mode-container'.
    // `... ${...} ...` é uma "Template String" do JavaScript.
    <div className={`App ${isDarkMode ? 'dark-mode-container' : ''}`}>
      
      {/* --- SETAS EXTERNAS (Posicionamento Absoluto) --- */}
      {/* {isVisible && ...} é um "Curto-Circuito".
          Significa: "SE 'isVisible' for 'true', ENTÃO renderize este bloco."
          Se for 'false', o React ignora o bloco inteiramente. */}
      {isVisible && (
        // '<>' é um "Fragmento". É uma "div invisível" para agrupar elementos
        // sem adicionar lixo ao HTML.
        <>
          {/* O CSS vai posicionar esta seta FORA da caixa, à esquerda. */}
          <div className="explanation-arrow arrow-index-css">
            <strong>index.css</strong> (Fundo da página)
          </div>

          {/* O CSS vai posicionar esta seta FORA da caixa, à direita. */}
          <div className="explanation-arrow arrow-app-css">
            <strong>App.css</strong> (Estilos desta caixa)
          </div>
        </>
      )}
      
      {/* --- CONTEÚDO INTERNO (Posicionamento Normal) --- */}

      <div className="top-controls">
        <button className="btn btn-theme-toggle" onClick={handleToggleDarkMode}>
          {/* {isDarkMode ? 'Modo Claro ☀️' : 'Modo Escuro 🌙'}
              Isto é um "Operador Ternário". É um IF/ELSE em uma linha.
              LEIA-SE: (condição) ? (valor se true) : (valor se false) */}
          {isDarkMode ? 'Modo Claro ☀️' : 'Modo Escuro 🌙'}
        </button>
      </div>

      {/* --- SETA INTERNA (App.jsx) --- */}
      {/* Esta seta também só aparece se 'isVisible' for true. */}
      {/* Como ela NÃO tem as classes 'arrow-index-css' ou 'arrow-app-css',
          o CSS vai tratá-la como um bloco normal (centralizado). */}
      {isVisible && (
        <div className="explanation-arrow arrow-app-jsx">
          <strong>App.jsx</strong> (Controla este conteúdo e lógica)
        </div>
      )}

      {/* Título da Contagem. As chaves {} permitem usar
          variáveis JavaScript dentro do HTML. */}
      <h1>Contagem: {count}</h1>

      <div className="button-container">
        {/* Atribui as funções de "receita" aos eventos 'onClick'.
            Note que é 'onClick={handleIncrement}' (passando a receita)
            e NÃO 'onClick={handleIncrement()}' (que executaria a receita agora). */}
        <button className="btn btn-increment" onClick={handleIncrement}>Incrementar</button>
        <button className="btn btn-decrement" onClick={handleDecrement}>Decrementar</button>
      </div>

      {/* O botão que liga/desliga as explicações. */}
      <button className="btn btn-toggle" onClick={handleToggleVisibility}>
        {isVisible ? 'Esconder Explicações' : 'Mostrar Explicações'}
      </button>

      {/* A caixa de texto de explicações, que também só aparece se 'isVisible' for true. */}
      {isVisible && (
        <div className="explanations">
          <h2>Como Esses Arquivos Funcionam Juntos</h2>
          
          <p><strong>1. main.jsx:</strong> Este arquivo "inicia" a aplicação e coloca o componente <strong>App</strong> na tela.</p>
          <p><strong>2. App.jsx:</strong> Aqui definimos "o que será mostrado" na tela, como a contagem e os botões de incremento e decremento.</p>
          <p><strong>3. App.css:</strong> Este arquivo "define o estilo" do componente `App`, como o layout e o design dos botões.</p>
          <p><strong>4. index.css:</strong> Define os "estilos globais" para a aplicação inteira, como o tipo de fonte e a cor de fundo.</p>

          <h3>Resumindo as Diferenças:</h3>
          <ol>
            <li><strong>main.jsx:</strong> Dá o "início" à aplicação e renderiza o componente `App` na tela.</li>
            <li><strong>App.jsx:</strong> Define "o conteúdo" (o número e os botões) que o usuário verá.</li>
            <li><strong>App.css:</strong> Estiliza "somente o componente `App`", incluindo a cor de fundo e os botões.</li>
            <li><strong>index.css:</strong> Aplica "estilos gerais" para toda a página, como fonte e cor de fundo.</li>
          </ol>
        </div>
      )}

      {/* --- SETA INTERNA (main.jsx) --- */}
      {/* Esta é a última seta, aparece no final da caixa. */}
      {isVisible && (
        <div className="explanation-arrow arrow-main-jsx">
          <strong>main.jsx</strong> (Renderiza todo este componente 'App' na tela)
        </div>
      )}

    </div> // Fim da div .App
  );
}

// Exporta o componente 'App' para que o 'main.jsx' possa importá-lo.
export default App;