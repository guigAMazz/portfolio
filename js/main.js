const secoes = document.querySelectorAll('#sobre, #habils, #projects, #contato');
const botoes = document.querySelectorAll('.navbar button');

// Mantém o item da navegação correspondente à seção visível.
const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;

        botoes.forEach((botao) => {
            const ativo = botao.closest('a')?.getAttribute('href') === `#${entrada.target.id}`;
            botao.classList.toggle('isVisible', ativo);
            if (ativo) botao.setAttribute('aria-current', 'location');
            else botao.removeAttribute('aria-current');
        });
    });
}, {
    rootMargin: '-25% 0px -55% 0px',
    threshold: 0
});

secoes.forEach((secao) => observer.observe(secao));

// Revela cartões e projetos conforme entram na área visível.
const elementosReveal = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entradas, observador) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('is-visible');
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    elementosReveal.forEach((elemento) => revealObserver.observe(elemento));
} else {
    elementosReveal.forEach((elemento) => elemento.classList.add('is-visible'));
}

// Permite virar os cartões de habilidade também pelo teclado.
document.querySelectorAll('.cartao').forEach((cartao) => {
    cartao.addEventListener('keydown', (evento) => {
        if (evento.key === 'Enter' || evento.key === ' ') {
            evento.preventDefault();
            cartao.classList.toggle('virado');
        }
    });
});


// Abre as imagens dos projetos em um visualizador quase em tela cheia.
const lightbox = document.getElementById('image-lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = lightbox.querySelector('.lightbox-close');
let imagemAnterior = null;

document.querySelectorAll('.pj-img').forEach((imagem) => {
    imagem.tabIndex = 0;
    imagem.setAttribute('role', 'button');
    imagem.setAttribute('aria-haspopup', 'dialog');
    imagem.setAttribute('aria-label', `Ampliar imagem: ${imagem.alt || 'prévia do projeto'}`);

    const abrir = () => {
        imagemAnterior = imagem;
        lightboxImage.src = imagem.currentSrc || imagem.src;
        lightboxImage.alt = imagem.alt;
        lightboxCaption.textContent = imagem.alt;
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('lightbox-active');
        lightboxClose.focus();
    };

    imagem.addEventListener('click', abrir);
    imagem.addEventListener('keydown', (evento) => {
        if (evento.key === 'Enter' || evento.key === ' ') {
            evento.preventDefault();
            abrir();
        }
    });
});

function fecharLightbox() {
    if (!lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-active');
    lightboxImage.removeAttribute('src');
    if (imagemAnterior) imagemAnterior.focus();
}

lightboxClose.addEventListener('click', fecharLightbox);
lightbox.addEventListener('click', (evento) => {
    if (evento.target === lightbox) fecharLightbox();
});
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') fecharLightbox();
});
