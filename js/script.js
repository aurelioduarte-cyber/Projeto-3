// ==========================================
// SELEÇÃO DE ELEMENTOS DO DOM
// ==========================================
const tituloPrincipal = document.querySelector('main h1');
const menuCheckbox = document.getElementById('menu-checkbox');
const header = document.querySelector('header');
const itensGaleria = document.querySelectorAll('.galeria-item img');
const botaoContraste = document.getElementById('dark-mode-toggle');
const corpoDaPagina = document.body;

// ==========================================
// INTERAÇÃO 1: MUDANÇA NO MENU (INPUT)
// ==========================================
menuCheckbox.addEventListener('change', () => {
  if (menuCheckbox.checked) {
    header.style.backgroundColor = '#2c3e50'; 
    header.style.transition = 'background-color 0.3s ease';
  } else {
    header.style.backgroundColor = ''; 
  }
});

// ==========================================
// INTERAÇÃO 2: CLIQUE NA GALERIA (ESTILO E CONTEÚDO)
// ==========================================
itensGaleria.forEach((imagem) => {
  imagem.addEventListener('click', () => {
    
    // Reseta efeitos visuais de todas as imagens
    itensGaleria.forEach(img => {
      img.style.transform = 'scale(1)';
      img.style.border = 'none';
      img.style.boxShadow = 'none';
    });

    // Modifica o ESTILO da imagem clicada
    imagem.style.transform = 'scale(1.05)';
    imagem.style.border = '3px solid #3498db';
    imagem.style.boxShadow = '0px 4px 15px rgba(0,0,0,0.3)';

    // Modifica o CONTEÚDO do H1 lá de cima dinamicamente
    const descricaoAlt = imagem.getAttribute('alt');
    tituloPrincipal.textContent = `CEJRA - Mostrando: ${descricaoAlt}`;
    tituloPrincipal.style.color = '#3498db';
  });
});

// ==========================================
// INTERAÇÃO 3: PASSO 3 - INTERRUPTOR DO MODO ESCURO
// ==========================================
botaoContraste.addEventListener('click', () => {
  // Liga/desliga a classe dark-mode no body
  corpoDaPagina.classList.toggle('dark-mode');
  
  // Altera dinamicamente o texto e o estilo do botão baseado no estado
  if (corpoDaPagina.classList.contains('dark-mode')) {
    botaoContraste.textContent = "☀️ Modo Claro";
    botaoContraste.style.backgroundColor = "#f1c40f"; 
    botaoContraste.style.color = "#000000";
  } else {
    botaoContraste.textContent = "🌙 Modo Escuro";
    botaoContraste.style.backgroundColor = "#3498db"; 
    botaoContraste.style.color = "#ffffff";
  }
});