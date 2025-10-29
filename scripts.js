function formatarNumero(num) {
  return num < 10 ? '0' + num : num;
}

// Atualiza o relógio
function atualizarRelogio() {
  const agora = new Date();
  const horas = formatarNumero(agora.getHours());
  const minutos = formatarNumero(agora.getMinutes());
  const segundos = formatarNumero(agora.getSeconds());

  const horaAtual = `${horas}:${minutos}:${segundos}`;
  document.getElementById('clock').textContent = horaAtual;
}

// Aplica tema com base na hora
function aplicarTemaAutomatico() {
  const hora = new Date().getHours();
  const corpo = document.body;

  if (hora >= 6 && hora < 18) {
    corpo.classList.add('light-theme');
  } else {
    corpo.classList.remove('light-theme');
  }
}

// Alterna tema manualmente
function alternarTemaManual() {
  document.body.classList.toggle('light-theme');
}

//  Inicialização
function iniciarRelogio() {
  atualizarRelogio();
  aplicarTemaAutomatico();

  setInterval(atualizarRelogio, 1000);
  setInterval(aplicarTemaAutomatico, 60 * 60 * 1000); // a cada 1h

  const botaoTema = document.getElementById('toggle-theme');
  botaoTema.addEventListener('click', alternarTemaManual);
}

//  Executa ao carregar
document.addEventListener('DOMContentLoaded', iniciarRelogio);