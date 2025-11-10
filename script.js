const buttons = document.querySelectorAll('.tab-button');
const contents = document.querySelectorAll('.tab-content');
const header = document.querySelector('header');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    // Desactivar todas las pestañas
    buttons.forEach(btn => {
      btn.classList.remove('active');
      btn.style.backgroundColor = '#e9ecef';
      btn.style.color = 'black';
    });
    contents.forEach(content => content.classList.remove('active'));

    // Activar la pestaña correspondiente
    button.classList.add('active');
    document.getElementById(button.dataset.tab).classList.add('active');

    // Cambiar colores según pestaña seleccionada
    if (button.dataset.tab === "emergencia") {
      button.style.backgroundColor = "red";
      button.style.color = "white";
      header.style.background = "linear-gradient(135deg, #ff4b2b, #c99b9bff)";
    } 
    else if (button.dataset.tab === "urgencia") {
      button.style.backgroundColor = "yellow";
      button.style.color = "black";
      header.style.background = "linear-gradient(135deg, #f7b733, #ffef96)";
    } 
    else if (button.dataset.tab === "otros") {
      button.style.backgroundColor = "green";
      button.style.color = "white";
      header.style.background = "linear-gradient(135deg, #00b09b, #96c93d)";
    }
  });
});
