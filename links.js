// ============================================================
//  EDITE AQUI os links da página.
//  Para trocar um link, mude só o "url". Para adicionar, copie
//  um bloco { ... } e cole na posição que quiser.
//
//  "nota" é o selo de lance que aparece no botão (cores do canal):
//    "livro" teoria (marrom, o logo do canal)
//    "!!"    brilhante (verde-água)
//    "!"     ótimo (azul)
//    "★"     melhor lance (verde)
//    "✓"     bom lance (verde-claro)
//    "?!"    imprecisão (amarelo)
//    "?"     erro (laranja)
//    "??"    capivarada (vermelho)
//
//  "destaque: true" deixa o botão dourado. Use em um só link.
// ============================================================

const PERFIL = {
  nome: "Analisado como Xadrez",
  frase: "Cenas de filmes e séries, lance a lance",
  chamada: "Vídeo novo todos os dias",
  foto: "img/logo.png",
};

const LINKS = [
  {
    nota: "!!",
    titulo: "Apoie o canal",
    descricao: "Ajude a manter vídeo novo todo dia",
    url: "https://buymeacoffee.com/analisadocomoxadrez",
    destaque: true,
  },
  {
    nota: "★",
    titulo: "Seja membro no YouTube",
    descricao: "Vídeos antecipados e voto na próxima cena",
    url: "https://www.youtube.com/@analisadocomoxadrez/join",
  },
  {
    nota: "✓",
    titulo: "Parcerias e contato",
    descricao: "contatoanalisadocxadrez@gmail.com",
    url: "mailto:contatoanalisadocxadrez@gmail.com",
  },
];

// Lojinha: produtos com link de afiliado. Enquanto a lista estiver
// vazia, a seção não aparece na página. Para adicionar um produto,
// copie o modelo abaixo para dentro dos colchetes, sem as barras //.
//
//  {
//    nome: "Tabuleiro de xadrez",
//    loja: "Amazon",
//    url: "https://...",             (o seu link de afiliado)
//    foto: "img/tabuleiro.jpg",      (opcional: sem foto, mostra um peão)
//  },
//
// Fotos: use fotos suas. A Amazon não permite baixar as imagens dela
// e guardar aqui. Nas outras lojas, confira as regras antes.
// Em "loja", escreva "Amazon" nos produtos dela: isso liga o aviso
// que o contrato da Amazon exige.
const PRODUTOS = [
  {
    nome: "Tabuleiros e peças de xadrez",
    loja: "Shopee",
    url: "https://s.shopee.com.br/5qAhxbX5Hh",
    foto: "img/produto-xadrez.jpg",
  },
  {
    nome: "Miniaturas de Breaking Bad",
    loja: "Shopee",
    url: "https://s.shopee.com.br/1W1inkBtpV",
    foto: "img/produto-miniaturas.jpg",
  },
  {
    nome: "Caneca de mentalista",
    loja: "Shopee",
    url: "https://s.shopee.com.br/LplPo2QYj",
    foto: "img/produto-caneca-mentalista.jpg",
  },
  // Escondido em 22/12/2026: a Shopee responde "O produto não existe".
  // {
  //   nome: "Cartão do Saul",
  //   loja: "Shopee",
  //   url: "https://s.shopee.com.br/2LapnWKGbO",
  // },
];

// Ícones das redes no rodapé. Apague a linha da rede que não usar.
const REDES = [
  { rede: "youtube",   url: "https://www.youtube.com/@analisadocomoxadrez" },
  { rede: "instagram", url: "https://www.instagram.com/analisadocomoxadrez" },
  { rede: "tiktok",    url: "https://www.tiktok.com/@analisadocomoxadrez" },
];
