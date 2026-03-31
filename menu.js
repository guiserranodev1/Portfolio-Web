// SELEÇÃO DOS ELEMENTOS DO DOM
let btnMenu = document.getElementById('btn-menu');
let menu = document.getElementById('menu-mobile');
let overlay = document.getElementById('overlay-menu');
let btnFechar = document.querySelector('.btn-fechar');

// FUNÇÃO PARA ABRIR O MENU
btnMenu.addEventListener('click', () => {
    menu.classList.add('abrir-menu');
});

// FUNÇÃO PARA FECHAR O MENU
// (Reutilizamos essa função para não repetir código)
let fecharMenu = () => {
    menu.classList.remove('abrir-menu');
};

// Fecha ao clicar no X
btnFechar.addEventListener('click', fecharMenu);

// Fecha ao clicar no fundo escuro (overlay)
overlay.addEventListener('click', fecharMenu);

/* MELHORIA DE UX (EXPERIÊNCIA DO USUÁRIO):
   Fecha o menu automaticamente quando o usuário clica em um link.
   Isso é essencial para links âncora (ex: #specialties) na mesma página.
*/
let linksDoMenu = document.querySelectorAll('.menu-desktop ul li a');

linksDoMenu.forEach((link) => {
    link.addEventListener('click', fecharMenu);
});

// ... (Seu código do menu está aqui em cima)

/* =========================================
   SISTEMA DE SCROLL REVEAL
   ========================================= */

// Cria o observador
const myObserver = new IntersectionObserver((entries) => {
    entries.forEach( (entry) => {
        // Se o elemento estiver visível na tela
        if(entry.isIntersecting){
            entry.target.classList.add('active'); // Adiciona a classe que faz aparecer
        } else {
            // Opcional: Se quiser que a animação repita ao subir e descer a tela, descomente a linha abaixo:
            // entry.target.classList.remove('active'); 
        }
    });
});

// Seleciona todos os elementos que tem a classe .reveal
const elements = document.querySelectorAll('.reveal');

// Manda o observador vigiar cada um deles
elements.forEach( (element) => myObserver.observe(element) );