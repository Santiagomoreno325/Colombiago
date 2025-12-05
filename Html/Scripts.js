// Accesibilidad
let fontSize = 16;

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

function changeFontSize(amount) {
  fontSize += amount;
  if (fontSize < 12) fontSize = 12;
  if (fontSize > 24) fontSize = 24;
  document.body.style.fontSize = fontSize + 'px';
}

// scroll 
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function(e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute("href"));
    if (destino) {
      destino.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// formularios
const btnLogin = document.querySelector('.btn-login');
const btnRegistro = document.querySelector('.btn-register');
const formLogin = document.getElementById('form-login');
const formRegistro = document.getElementById('form-registro');

if (btnLogin && btnRegistro) {
  btnLogin.addEventListener('click', () => {
    formLogin.classList.add('activo');
    formRegistro.classList.remove('activo');
  });

  btnRegistro.addEventListener('click', () => {
    formRegistro.classList.add('activo');
    formLogin.classList.remove('activo');
  });
}

window.addEventListener('load', () => {
  if (location.hash === "#registro") {
    formRegistro.classList.add('activo');
  } else {
    formLogin.classList.add('activo');
  }
});



const modal = document.getElementById('modal');
const loginForm = document.getElementById('login-form');
const registroForm = document.getElementById('registro-form');
const cerrarModal = document.getElementById('cerrarModal');

// Botones del menú
document.querySelector('.btn-login').addEventListener('click', function(e) {
  e.preventDefault();
  modal.style.display = 'flex';
  loginForm.classList.remove('oculto');
  registroForm.classList.add('oculto');
});

document.querySelector('.btn-register').addEventListener('click', function(e) {
  e.preventDefault();
  modal.style.display = 'flex';
  registroForm.classList.remove('oculto');
  loginForm.classList.add('oculto');
});

// Cerrar modal
cerrarModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Cerrar al hacer clic fuera
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});


  document.querySelectorAll('.ver-mas').forEach(boton => {
    boton.addEventListener('click', function(e) {
      e.preventDefault();
      const modal = document.getElementById('modalDestino');
      const titulo = document.getElementById('tituloDestino');
      titulo.textContent = this.dataset.destino;
      modal.style.display = 'flex';
    });
  });

  document.getElementById('cerrarDestino').addEventListener('click', () => {
    document.getElementById('modalDestino').style.display = 'none';
  });

  window.addEventListener('click', e => {
    if (e.target.id === 'modalDestino') {
      document.getElementById('modalDestino').style.display = 'none';
    }
  });
