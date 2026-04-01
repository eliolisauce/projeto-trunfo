// src/data.ts
export interface Carta {
  nome: string;
  imagem: string;
  atributo1: number; // Força
  atributo2: number; // Velocidade
  atributo3: number; // Inteligência
  poder: 'Hamon' | 'Stand' | 'Spin' | 'Vampiro' | 'Outro'; // Pode incluir outros se necessário
  raridade: 'Comum' | 'Raro' | 'Lendário';
}

export const deck: Carta[] = [
  // 10 primeiros (já existentes, ajustando poder)
  {
    nome: "Jotaro Kujo",
    imagem: "/imagens/jotaro.webp",
    atributo1: 95,
    atributo2: 99,
    atributo3: 90,
    poder: "Stand",
    raridade: "Lendário"
  },
  {
    nome: "Dio Brando",
    imagem: "/imagens/dio.jpg",
    atributo1: 90,
    atributo2: 90,
    atributo3: 90,
    poder: "Vampiro",
    raridade: "Lendário"
  },
  {
    nome: "Joseph Joestar",
    imagem: "/imagens/joseph.webp",
    atributo1: 80,
    atributo2: 80,
    atributo3: 90,
    poder: "Hamon",
    raridade: "Raro"
  },
  {
    nome: "Giorno Giovanna",
    imagem: "/imagens/giorno.jpg",
    atributo1: 75,
    atributo2: 75,
    atributo3: 90,
    poder: "Stand",
    raridade: "Lendário"
  },
  {
    nome: "Jolyne Cujoh",
    imagem: "/imagens/jolyne.jpg",
    atributo1: 80,
    atributo2: 80,
    atributo3: 85,
    poder: "Stand",
    raridade: "Raro"
  },
  {
    nome: "Kira Yoshikage",
    imagem: "/imagens/kira.jpg",
    atributo1: 70,
    atributo2: 60,
    atributo3: 90,
    poder: "Stand",
    raridade: "Raro"
  },
  {
    nome: "Josuke Higashikata",
    imagem: "/imagens/josuke.jpg",
    atributo1: 89,
    atributo2: 90,
    atributo3: 85,
    poder: "Stand",
    raridade: "Raro"
  },
  {
    nome: "Jean Pierre Polnareff",
    imagem: "/imagens/polnareff.png",
    atributo1: 75,
    atributo2: 90,
    atributo3: 70,
    poder: "Stand",
    raridade: "Comum"
  },
  {
    nome: "Mohammed Avdol",
    imagem: "/imagens/avdol.png",
    atributo1: 80,
    atributo2: 65,
    atributo3: 80,
    poder: "Stand",
    raridade: "Comum"
  },
  {
    nome: "Noriaki Kakyoin",
    imagem: "/imagens/kakyoin.webp",
    atributo1: 75,
    atributo2: 70,
    atributo3: 90,
    poder: "Stand",
    raridade: "Comum"
  },
  // Novos 10 personagens
  {
    nome: "Enrico Pucci",
    imagem: "/imagens/pucci.jpg",
    atributo1: 80,
    atributo2: 80,
    atributo3: 85,
    poder: "Stand",
    raridade: "Lendário"
  },
  {
    nome: "Bruno Bucciarati",
    imagem: "/imagens/bucciarati.png",
    atributo1: 75,
    atributo2: 70,
    atributo3: 80,
    poder: "Stand",
    raridade: "Raro"
  },
  {
    nome: "Narancia Ghirga",
    imagem: "/imagens/narancia.jpg",
    atributo1: 70,
    atributo2: 75,
    atributo3: 60,
    poder: "Stand",
    raridade: "Comum"
  },
  {
    nome: "Okuyasu Nijimura",
    imagem: "/imagens/okuyasu.png",
    atributo1: 85,
    atributo2: 70,
    atributo3: 40,
    poder: "Stand",
    raridade: "Comum"
  },
  {
    nome: "Jonathan Joestar",
    imagem: "/imagens/jonathan.jpg",
    atributo1: 80,
    atributo2: 80,
    atributo3: 85,
    poder: "Hamon",
    raridade: "Lendário"
  },
  {
    nome: "Gyro Zeppeli",
    imagem: "/imagens/gyro.jpg",
    atributo1: 85,
    atributo2: 85,
    atributo3: 80,
    poder: "Spin",
    raridade: "Raro"
  },
  {
    nome: "Johnny Joestar",
    imagem: "/imagens/johnny.jpg",
    atributo1: 80,
    atributo2: 75,
    atributo3: 85,
    poder: "Spin",
    raridade: "Raro"
  },
  {
    nome: "Guido Mista",
    imagem: "/imagens/mista.png",
    atributo1: 60,
    atributo2: 100,
    atributo3: 70,
    poder: "Stand",
    raridade: "Comum"
  },
  {
    nome: "Kars",
    imagem: "/imagens/kars.png",
    atributo1: 95,
    atributo2: 85,
    atributo3: 95,
    poder: "Vampiro",
    raridade: "Lendário"
  },
  {
    nome: "Caesar Zeppeli",
    imagem: "/imagens/caesar.jpg",
    atributo1: 80,
    atributo2: 85,
    atributo3: 85,
    poder: "Hamon",
    raridade: "Raro"
  }
];