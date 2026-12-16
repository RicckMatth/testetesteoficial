const botao = document.querySelector('button');
const painel = document.querySelector('section');
botao?.addEventListener('click', () => {
  painel.hidden = !painel.hidden;
});