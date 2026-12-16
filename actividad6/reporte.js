// Práctica local. Los datos personales no se almacenan ni se envían.
const form = document.querySelector('form');
const mensaje = document.querySelector('[role="status"]');
form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  mensaje.textContent = 'Reporte válido. Simulación completada sin enviar datos.';
});
for (const tipo of ['input', 'reset']) {
  form.addEventListener(tipo, () => { mensaje.textContent = ''; });
}
