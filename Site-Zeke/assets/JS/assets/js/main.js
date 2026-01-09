// Lógica geral: navegação, tema
document.addEventListener('DOMContentLoaded', () => {
    console.log('Zeke Store carregado ✦');
    // Adicionar transições a elementos
    const btns = document.querySelectorAll('.btn');
    btns.forEach(btn => {
        btn.addEventListener('mouseover', () => {
            if (btn.classList.contains('add-cart')) {
                btn.textContent = 'põe no bolso ⭐';
            }
        });
        btn.addEventListener('mouseout', () => {
            if (btn.classList.contains('add-cart')) {
                btn.textContent = 'Adicionar ao Carrinho';
            }
        });
    });
});