
let contador = 0;

const elementoContador = document.getElementById('counterValue');
const btnAumentar = document.getElementById('btnIncrease');
const btnDiminuir = document.getElementById('btnDecrease');

function atualizarContador() {
  elementoContador.textContent = contador;
}

btnAumentar.addEventListener('click', () => {
  contador++;
  atualizarContador();
});

btnDiminuir.addEventListener('click', () => {
  contador--;
  atualizarContador();
});

const fontes = [
  'Roboto',
  'Open Sans',
  'Lato',
  'Montserrat',
  'Oswald',
  'Raleway',
  'Poppins',
  'Merriweather',
  'Playfair Display',
  'Ubuntu',
  'Nunito',
  'Dancing Script',
  'Pacifico',
  'Indie Flower',
  'Lobster'
];

// Função para gerar cor RGB aleatória
function gerarCorAleatoria() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

// Função para selecionar fonte aleatória
function selecionarFonteAleatoria() {
  const indice = Math.floor(Math.random() * fontes.length);
  return fontes[indice];
}

// Selecionando elementos
const titulo = document.getElementById('titulo');
const paragrafo = document.getElementById('paragrafo');
const btnCorFundo = document.getElementById('btnBgColor');
const btnCorTitulo = document.getElementById('btnTitleColor');
const btnCorParagrafo = document.getElementById('btnParaColor');
const btnFonteTitulo = document.getElementById('btnTitleFont');
const btnFonteParagrafo = document.getElementById('btnParaFont');
const btnAlterarTudo = document.getElementById('btnAll');

// Event Listeners
btnCorFundo.addEventListener('click', () => {
  document.body.style.backgroundColor = gerarCorAleatoria();
  btnCorFundo.style.backgroundColor = gerarCorAleatoria();
  btnCorFundo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
});

btnCorTitulo.addEventListener('click', () => {
  titulo.style.color = gerarCorAleatoria();
  btnCorTitulo.style.backgroundColor = gerarCorAleatoria();
  btnCorTitulo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
});

btnCorParagrafo.addEventListener('click', () => {
  paragrafo.style.color = gerarCorAleatoria();
  btnCorParagrafo.style.backgroundColor = gerarCorAleatoria();
  btnCorParagrafo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
});

btnFonteTitulo.addEventListener('click', () => {
  titulo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
  btnFonteTitulo.style.backgroundColor = gerarCorAleatoria();
  btnFonteTitulo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
});

btnFonteParagrafo.addEventListener('click', () => {
  paragrafo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
  btnFonteParagrafo.style.backgroundColor = gerarCorAleatoria();
  btnFonteParagrafo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
});

btnAlterarTudo.addEventListener('click', () => {
  document.body.style.backgroundColor = gerarCorAleatoria();
  titulo.style.color = gerarCorAleatoria();
  paragrafo.style.color = gerarCorAleatoria();
  titulo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
  paragrafo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
  btnAlterarTudo.style.backgroundColor = gerarCorAleatoria();
  btnAlterarTudo.style.fontFamily = `'${selecionarFonteAleatoria()}', sans-serif`;
});