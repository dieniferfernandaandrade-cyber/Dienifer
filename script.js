// ==========================================================================
// 1. GESTÃO DE DADOS (CONTEÚDO DINÂMICO)
// ==========================================================================

const recursosDados = [
    { titulo: "Leitores de Tela otimizados", desc: "Tags HTML estruturadas perfeitamente para garantir navegação fluida por sintetizadores de voz." },
    { titulo: "Navegação por Teclado", desc: "Suporte 100% focado em navegação via Tab/Shift+Tab para quem não utiliza o mouse." },
    { titulo: "Design Responsivo", desc: "Interface adaptável que mantém a legibilidade e proporção em qualquer tamanho de tela." }
];

const depoimentosDados = [
    { texto: '"O site é incrivelmente fácil de navegar usando apenas o teclado. Um exemplo prático de acessibilidade!"', autor: "- Mariana Silva" },
    { texto: '"Como desenvolvedora cega, fiquei impressionada com a qualidade das descrições e semântica do código."', autor: "- Roberto Souza" },
    { texto: '"O modo de alto contraste salvou minha leitura durante a noite. Excelente experiência."', autor: "- Clara Dias" }
];

const faqDados = [
    { pergunta: "O que é WCAG?", resposta: "WCAG são as Diretrizes de Acessibilidade para Conteúdo Web, o padrão internacional de boas práticas de inclusão na internet." },
    { pergunta: "Como funciona o modo de alto contraste?", resposta: "Ele altera dinamicamente as variáveis de cor nativas do CSS, invertendo fundos e textos para otimizar o brilho e contraste visual." }
];

// Renderizadores de Dados
function renderizarComponentes() {
    // 1. Grid de Recursos
    const grid = document.getElementById("resources-grid");
    grid.innerHTML = recursosDados.map(item => `
        <article class="card">
            <h3>${item.titulo}</h3>
            <p>${item.desc}</p>
        </article>
    `).join('');

    // 2. Carrossel de Depoimentos
    const slider = document.getElementById("carousel-images");
    slider.innerHTML = depoimentosDados.map((item, index) => `
        <div class="carousel-item" role="group" aria-roledescription="slide" aria-label="${index + 1} de ${depoimentosDados.length}">
            <p>${item.texto}</p>
            <strong>${item.autor}</strong>
        </div>
    `).join('');

    // 3. Accordion do FAQ
    const accordion = document.getElementById("faq-accordion");
    accordion.innerHTML = faqDados.map((item, index) => `
        <div class="accordion-item">
            <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-ans-${index}">
                ${item.pergunta}
                <span aria-hidden="true">+</span>
            </button>
            <div id="faq-ans-${index}" class="accordion-content" aria-hidden="true">
                <p>${item.resposta}</p>
            </div>
        </div>
    `).join('');
}

// ==========================================================================
// 2. ACESSIBILIDADE DE FONTES E CONTRASTE
// ==========================================================================

const body = document.body;
let tamanhoFonteAtual = 100; // Porcentagem do tamanho padrão (16px)

document.getElementById("btn-contrast").addEventListener("click", function() {
    const isHighContrast = body.classList.toggle("high-contrast");
    this.setAttribute("aria-pressed", isHighContrast);
});

document.getElementById("btn-font-increase").addEventListener("click", () => {
    if(tamanhoFonteAtual < 140) {
        tamanhoFonteAtual += 10;
        document.documentElement.style.fontSize = `${tamanhoFonteAtual}%`;
    }
});

document.getElementById("btn-font-decrease").addEventListener("click", () => {
    if(tamanhoFonteAtual > 80) {
        tamanhoFonteAtual -= 10;
        document.documentElement.style.fontSize = `${tamanhoFonteAtual}%`;
    }
});

// ==========================================================================
// 3. INTERATIVIDADE: CARROSSEL, ACORDEÃO E SCROLL REVEAL
// ==========================================================================

let slideIndex = 0;

function gerenciarCarrossel() {
    const slider = document.getElementById("carousel-images");
    const itens = document.querySelectorAll(".carousel-item");
    
    document.getElementById("next-slide").addEventListener("click", () => {
        slideIndex = (slideIndex + 1) % itens.length;
        atualizarSlide();
    });

    document.getElementById("prev-slide").addEventListener("click", () => {
        slideIndex = (slideIndex - 1 + itens.length) % itens.length;
        atualizarSlide();
    });

    function atualizarSlide() {
        slider.style.transform = `translateX(-${slideIndex * 100}%)`;
    }
}

function gerenciarAcordeao() {
    const triggers = document.querySelectorAll(".accordion-trigger");

    triggers.forEach(trigger => {
        trigger.addEventListener("click", function() {
            const content = this.nextElementSibling;
            const isExpanded = this.getAttribute("aria-expanded") === "true";
            
            // Alterna o estado atual
            this.setAttribute("aria-expanded", !isExpanded);
            content.setAttribute("aria-hidden", isExpanded);
            
            // Controla o sinal visual (+ / -)
            this.querySelector("span").textContent = isExpanded ? "+" : "−";
        });
    });
}

// Scroll Reveal suave usando IntersectionObserver API
function gerenciarScrollReveal() {
    const elementos = document.querySelectorAll(".scroll-reveal");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.1 });

    elementos.forEach(el => observer.observe(el));
}

// Inicialização Geral
document.addEventListener("DOMContentLoaded", () => {
    renderizarComponentes();
    gerenciarCarrossel();
    gerenciarAcordeao();
    gerenciarScrollReveal();
});