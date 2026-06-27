// ==========================================
// 1. SELEÇÃO DE ELEMENTOS DO DOM
// ==========================================
const tituloPrincipal = document.querySelector('main h1');
const menuCheckbox = document.getElementById('menu-checkbox');
const header = document.querySelector('header');
const itensGaleria = document.querySelectorAll('.galeria-item img');

// ==========================================
// 2. RESPOSTA A EVENTOS, CONTEÚDO E ESTILO
// ==========================================

// --- Evento 1: Input (Mudança no estado do Menu Hambúrguer) ---
menuCheckbox.addEventListener('change', () => {
  if (menuCheckbox.checked) {
    // Modificando estilo dinamicamente quando o menu abre
    header.style.backgroundColor = '#2c3e50'; 
    header.style.transition = 'background-color 0.3s ease';
  } else {
    // Restaurando o estilo original quando fecha
    header.style.backgroundColor = ''; 
  }
});

// --- Evento 2: Clique (Interação com a Galeria de Fotos) ---
// Como temos várias imagens, usamos forEach para aplicar o evento em cada uma
itensGaleria.forEach((imagem, index) => {
  imagem.addEventListener('click', () => {
    
    // Modificação de Estilo: Reseta o destaque de todas as imagens antes
    itensGaleria.forEach(img => {
      img.style.transform = 'scale(1)';
      img.style.border = 'none';
      img.style.boxShadow = 'none';
    });

    // Modificação de Estilo na imagem clicada (Efeito de Zoom e Borda)
    imagem.style.transform = 'scale(1.08)';
    imagem.style.border = '3px solid #3498db';
    imagem.style.boxShadow = '0px 4px 15px rgba(0,0,0,0.3)';
    imagem.style.transition = 'all 0.3s ease';

    // Modificação de Conteúdo: Altera o H1 principal baseado na imagem clicada
    const descricaoAlt = imagem.getAttribute('alt');
    tituloPrincipal.textContent = `CEJRA - Visualizando: ${descricaoAlt}`;
    tituloPrincipal.style.color = '#3498db'; // Altera a cor do título para dar feedback
  });
});