let carrinho = [];
const MEU_WHATSAPP = "5538988616172"; // <--- COLOQUE O SEU NÚMERO AQUI (com código do país)

const modal = document.getElementById('cart-modal');
const btnCartBar = document.querySelector('.btn-cart');
const btnClose = document.getElementById('close-modal');
const paymentSelect = document.getElementById('payment-method');
const deliverySelect = document.getElementById('delivery-type');
const addressWrapper = document.getElementById('address-wrapper');
const changeWrapper = document.getElementById('change-wrapper');

// 1. FILTRO DE CATEGORIAS
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.card').forEach(card => {
            if (filter === 'todos' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// 2. MOSTRAR/OCULTAR CAMPOS (Retirada e Troco)
deliverySelect.addEventListener('change', () => {
    addressWrapper.style.display = deliverySelect.value === 'Retirada' ? 'none' : 'block';
});

paymentSelect.addEventListener('change', () => {
    changeWrapper.style.display = paymentSelect.value === 'Dinheiro' ? 'block' : 'none';
});

// 3. ADICIONAR AO CARRINHO
document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.card');
        const nome = card.querySelector('h3').innerText;
        const preco = parseFloat(card.querySelector('.price').innerText.replace('R$ ', '').replace(',', '.'));
        carrinho.push({ nome, preco });
        atualizarBarra();
        btn.innerText = "✓";
        setTimeout(() => btn.innerText = "Adicionar +", 700);
    });
});

function atualizarBarra() {
    const total = carrinho.reduce((acc, i) => acc + i.preco, 0);
    document.getElementById('cart-count').innerText = carrinho.length;
    document.getElementById('cart-total').innerText = total.toLocaleString('pt-PT', { minimumFractionDigits: 2 });
}

// 4. ABRIR CARRINHO
btnCartBar.onclick = () => {
    if (carrinho.length === 0) return alert("O seu carrinho está vazio!");
    renderizarItens();
    modal.style.display = 'block';
}

function renderizarItens() {
    const itemList = document.getElementById('cart-items-list');
    itemList.innerHTML = "";
    let soma = 0;
    carrinho.forEach((item, index) => {
        soma += item.preco;
        itemList.innerHTML += `
            <div class="cart-item">
                <span>${item.nome}</span>
                <div>
                    <span>R$ ${item.preco.toFixed(2)}</span>
                    <button class="btn-remove" onclick="removerItem(${index})">X</button>
                </div>
            </div>`;
    });
    document.getElementById('modal-total-value').innerText = `R$ ${soma.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}`;
}

function removerItem(index) {
    carrinho.splice(index, 1);
    renderizarItens();
    atualizarBarra();
    if (carrinho.length === 0) modal.style.display = 'none';
}

btnClose.onclick = () => modal.style.display = 'none';

// 5. ENVIAR PARA WHATSAPP
document.getElementById('send-whatsapp').onclick = () => {
    const nome = document.getElementById('user-name').value;
    const fone = document.getElementById('user-phone').value;
    const tipoPedido = deliverySelect.value;
    const end = document.getElementById('address').value;
    const pag = paymentSelect.value;
    const troco = document.getElementById('change-value').value;

    if (!nome || !fone) return alert("Por favor, preencha o seu nome e contacto!");
    if (tipoPedido === 'Entrega' && !end) return alert("Por favor, preencha a morada de entrega!");

    let msg = `*NOVO PEDIDO - ${tipoPedido.toUpperCase()}*\n`;
    msg += `--------------------------\n`;
    msg += `*Cliente:* ${nome}\n*Telemóvel:* ${fone}\n`;
    msg += `--------------------------\n`;
    carrinho.forEach(i => msg += `• ${i.nome} (R$ ${i.preco.toFixed(2)})\n`);
    msg += `--------------------------\n`;
    msg += `*Total:* R$ ${carrinho.reduce((a,b)=>a+b.preco,0).toFixed(2)}\n`;
    msg += `*Pagamento:* ${pag}\n`;
    if (pag === 'Dinheiro' && troco) msg += `*Troco para:* R$ ${troco}\n`;
    if (tipoPedido === 'Entrega') msg += `*Morada:* ${end}`;

    window.open(`https://wa.me/${MEU_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}