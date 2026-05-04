// 1. Interactividad de Botones (Agrandar al pasar el mouse)
const allButtons = document.querySelectorAll('.nav-btn, .peticion-btn');

allButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'scale(1.2)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'scale(1)';
    });
});

// 2. Animación de las imágenes (Giro leve)
const images = document.querySelectorAll('.gallery-img');

images.forEach(img => {
    img.addEventListener('mouseenter', () => {
        img.style.transform = 'rotate(5deg) scale(1.05)';
    });
    img.addEventListener('mouseleave', () => {
        img.style.transform = 'rotate(0deg) scale(1)';
    });
});

// 3. Funcionalidad del Modal (Imagen en grande al hacer click)
const modal = document.getElementById("modal");
const modalImg = document.getElementById("img-modal");
const span = document.getElementsByClassName("close")[0];

images.forEach(img => {
    img.onclick = function() {
        modal.style.display = "block";
        modalImg.src = this.src;
    }
});

span.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}