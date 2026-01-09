// Carrinho com localStorage
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const prod = products.find(p => p.id === id);
    if (prod) {
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...prod, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('Adicionado ao carrinho! ⭐');
    }
}

function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cart-items');
    const totalElem = document.getElementById('total');
    container.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width:50px;">
            <h3>${item.name} x ${item.quantity}</h3>
            <p>R$ ${(item.price * item.quantity).toFixed(2)}</p>
            <button onclick="removeFromCart(${item.id})">Remover</button>
        `;
        container.appendChild(div);
        total += item.price * item.quantity;
    });
    totalElem.textContent = `Total: R$ ${total.toFixed(2)}`;
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
}