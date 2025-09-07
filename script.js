function jugar(eleccionJugador) {
  const opciones = ['piedra', 'papel', 'tijera'];
  const eleccionComputadora = opciones[Math.floor(Math.random() * 3)];

  let resultado = '';

  if (eleccionJugador === eleccionComputadora) {
    resultado = `Empate. Ambos eligieron ${eleccionJugador}.`;
  } else if (
    (eleccionJugador === 'piedra' && eleccionComputadora === 'tijera') ||
    (eleccionJugador === 'papel' && eleccionComputadora === 'piedra') ||
    (eleccionJugador === 'tijera' && eleccionComputadora === 'papel')
  ) {
    resultado = `¡Ganaste! La computadora eligió ${eleccionComputadora}.`;
  } else {
    resultado = `¡Perdiste! La computadora eligió ${eleccionComputadora}.`;
  }

  document.getElementById('resultado').textContent = resultado;
}
