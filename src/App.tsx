import { useState } from 'react';
import './App.css';
import { deck } from './data';
import type { Carta } from './data';
import Card from './components/Card';

type Modo = 'galeria' | 'duelo';

function App() {
  const [modo, setModo] = useState<Modo>('duelo');
  const [cartasDuelo, setCartasDuelo] = useState<Carta[]>(() => {
    const indice1 = Math.floor(Math.random() * deck.length);
    let indice2 = Math.floor(Math.random() * deck.length);
    while (indice2 === indice1 && deck.length > 1) {
      indice2 = Math.floor(Math.random() * deck.length);
    }
    return [deck[indice1], deck[indice2]];
  });
  const [placar, setPlacar] = useState({ jogador1: 0, jogador2: 0 });
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [jogadorVencedor, setJogadorVencedor] = useState<number | null>(null);

  // Função para sortear novas cartas e já comparar
  const sortearEComparar = () => {
    // Sorteia duas cartas diferentes
    const indice1 = Math.floor(Math.random() * deck.length);
    let indice2 = Math.floor(Math.random() * deck.length);
    while (indice2 === indice1 && deck.length > 1) {
      indice2 = Math.floor(Math.random() * deck.length);
    }
    const novasCartas: [Carta, Carta] = [deck[indice1], deck[indice2]];
    setCartasDuelo(novasCartas);

    // Se o jogo já terminou, não compara (apenas sorteia)
    if (jogadorVencedor) return;

    // Calcula a soma dos atributos de cada carta
    const soma1 = novasCartas[0].atributo1 + novasCartas[0].atributo2 + novasCartas[0].atributo3;
    const soma2 = novasCartas[1].atributo1 + novasCartas[1].atributo2 + novasCartas[1].atributo3;

    let resultado = '';
    let novoPlacar = { ...placar };

    if (soma1 > soma2) {
      novoPlacar.jogador1 += 1;
      resultado = '🏆 Jogador 1 venceu a rodada!';
    } else if (soma2 > soma1) {
      novoPlacar.jogador2 += 1;
      resultado = '🏆 Jogador 2 venceu a rodada!';
    } else {
      resultado = '🤝 Empate! Ninguém pontua.';
    }

    setPlacar(novoPlacar);

    // Verifica se alguém atingiu 15 pontos
    if (novoPlacar.jogador1 >= 15) {
      setJogadorVencedor(1);
      setMensagem('🎉 Jogador 1 venceu o jogo! Parabéns!');
    } else if (novoPlacar.jogador2 >= 15) {
      setJogadorVencedor(2);
      setMensagem('🎉 Jogador 2 venceu o jogo! Parabéns!');
    } else {
      setMensagem(resultado);
    }
  };

  const irParaGaleria = () => setModo('galeria');
  const irParaDuelo = () => {
    setModo('duelo');
    setJogadorVencedor(null);
    setMensagem(null);
    setPlacar({ jogador1: 0, jogador2: 0 });
    sortearEComparar(); // já inicia com um sorteio
  };

  const reiniciarJogo = () => {
    setPlacar({ jogador1: 0, jogador2: 0 });
    setJogadorVencedor(null);
    setMensagem(null);
    sortearEComparar();
  };

  return (
    <div className="app">
      <header>
        <h1>JoJo's Bizarre Trunfo</h1>
        <div className="placar">
          <span>Jogador 1: {placar.jogador1}</span>
          <span>Jogador 2: {placar.jogador2}</span>
        </div>
      </header>

      {mensagem && (
        <div className="mensagem-rodada">
          {mensagem}
        </div>
      )}

      <div className="arena">
        {modo === 'galeria' ? (
          <div className="galeria">
            {deck.map((carta, index) => (
              <Card key={index} carta={carta} />
            ))}
          </div>
        ) : (
          <>
            <div className="card-wrapper">
              <span className="jogador-tag">Jogador 1</span>
              <Card carta={cartasDuelo[0]} />
            </div>
            <div className="card-wrapper">
              <span className="jogador-tag">Jogador 2</span>
              <Card carta={cartasDuelo[1]} />
            </div>
          </>
        )}
      </div>

      <div className="painel-acoes">
        {modo === 'galeria' ? (
          <button onClick={irParaDuelo}>⚔️ Modo Duelo</button>
        ) : (
          <>
            {!jogadorVencedor ? (
              <button onClick={sortearEComparar}>🎲 Sortear Cartas</button>
            ) : (
              <button onClick={reiniciarJogo}>🔄 Reiniciar Jogo</button>
            )}
            <button onClick={irParaGaleria}>📚 Modo Galeria</button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;