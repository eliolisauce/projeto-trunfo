import React from 'react';
import type { Carta } from '../data';

interface CardProps {
  carta: Carta;
}

const Card: React.FC<CardProps> = ({ carta }) => {
  return (
    <div className="card">
      <img src={carta.imagem} alt={carta.nome} />
      <h3>{carta.nome}</h3>
      <ul>
        <li>Força: {carta.atributo1}</li>
        <li>Velocidade: {carta.atributo2}</li>
        <li>Inteligência: {carta.atributo3}</li>
        <li>Poder: {carta.poder}</li>
      </ul>
      <p className={`raridade ${carta.raridade.toLowerCase()}`}>
        {carta.raridade}
      </p>
    </div>
  );
};

export default Card;