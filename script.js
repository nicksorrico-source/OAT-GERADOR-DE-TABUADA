const input = document.getElementById('numero');
const btnGerar = document.getElementById('gerar');
const btnLimpar = document.getElementById('limpar');
const resultado = document.getElementById('resultado');

function gerarTabuada() {
  const n = Number(input.value.trim());
  if (!n && n !== 0) {
    alert('Digite um número válido.');
    input.focus();
    return;
  }
  if (Math.abs(n) > 999999999) {
    alert('Número muito grande. Digite até 9 dígitos.');
    input.focus();
    return;
  }

  let html = `<h2>Tabuada do ${n}</h2><ul>`;
  for (let i = 1; i <= 10; i++) {
    html += `<li>${n} × ${i} = <strong>${n * i}</strong></li>`;
  }
  html += `</ul>`;

  resultado.innerHTML = html;
}

btnGerar.addEventListener('click', gerarTabuada);
btnLimpar.addEventListener('click', () => {
  input.value = '';
  resultado.innerHTML = '';
  input.focus();
});
input.addEventListener('keydown', e => { if(e.key==='Enter') gerarTabuada(); });
