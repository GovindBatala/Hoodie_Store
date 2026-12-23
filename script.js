const products = [
    { id: 1, name: "Smoke White", price: 120, tag: "NEW", img: "https://tse4.mm.bing.net/th/id/OIP.GfEHw8nk9lWYaVm7jzWviwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 2, name: "Darkie Black", price: 145, tag: "LIMITED", img: "https://img.joomcdn.net/a8fddac95f7a430feb666ec5ca2afad50d69d252_original.jpeg" },
    { id: 3, name: "Dark Brown", price: 110, tag: "ECO", img: "https://tse1.mm.bing.net/th/id/OIP.6vtv_Wf_XGTDgJEhRi3CTgHaHa?w=1440&h=1440&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 4, name: "Cobalt Blue", price: 130, tag: "TRENDING", img: "https://cdn.clothbase.com/uploads/5ffc1713-ed70-43e0-8696-f90c094bca5e/clothbase_jordan_fz0581-480_0312766_1722089716905.jpg" },
    { id: 5, name: "Volcanic Red", price: 125, tag: "ESSENTIAL", img: "https://img.ltwebstatic.com/images3_pi/2021/07/26/1627293654fd8e342562940fb8d6a442502bf77ec6_thumbnail_405x552.jpg" },
    { id: 6, name: "Green Grassy", price: 115, tag: "ARCHIVE", img: "https://th.bing.com/th/id/R.39f35bee8140941a08616938cde7567b?rik=%2b%2beYi80%2fSxtudg&riu=http%3a%2f%2flacetos.com%2fcdn%2fshop%2ffiles%2fgreenlacetoshoodies.png%3fv%3d1707240764&ehk=1NKb49XWszfLk7VtF2mLslNhVuNtcGJgxWlucJ6okE4%3d&risl=&pid=ImgRaw&r=0" },
    { id: 8, name: "Fully Printed", price: 150, tag: "ULTRA", img: "https://store.tomorrowland.com/cdn/shop/files/od_dn_hd_bundle_97ef13ea-5020-4b36-8d2f-28ea01099ddf.png?v=1683831927&width=1100" }
];

let cart = [];
let selectedSizes = {};
let shippingCost = 15;

const productList = document.getElementById('product-list');
products.forEach(p => {
    productList.innerHTML += `
        <div class="h4u-table-row">
            <div class="img-container"><img src="${p.img}" alt="${p.name}"></div>
            <div>
                <h3 class="luxury-font text-sm mb-2 text-black font-bold">${p.name}</h3>
                <span class="text-[9px] border border-black/10 px-2 py-1 opacity-50 font-bold">${p.tag}</span>
            </div>
            <div class="product-sizes" id="sizes-${p.id}">
                ${['S', 'M', 'L', 'XL'].map(sz => `<button class="size-btn" onclick="selectSize(${p.id}, '${sz}', this)">${sz}</button>`).join('')}
            </div>
            <div class="product-actions flex flex-col items-end">
                <span class="luxury-font text-xs mb-4">$${p.price}</span>
                <button onclick="addToCart(${p.id})" class="text-[9px] border border-black px-4 py-2 hover:bg-black hover:text-white transition uppercase font-bold">Add</button>
            </div>
        </div>`;
});

function toggleMenu(id) {
    document.querySelectorAll('.side-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.getElementById('overlay').classList.add('active');
    if (id === 'sideCheckout') updateSummary();
}

function closeAll() {
    document.querySelectorAll('.side-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('overlay').classList.remove('active');
}

function selectSize(id, size, btn) {
    selectedSizes[id] = size;
    btn.parentElement.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active-size'));
    btn.classList.add('active-size');
}

function addToCart(id) {
    if (!selectedSizes[id]) {
        alert("Pick a size.");
        return;
    }
    const p = products.find(x => x.id === id);
    cart.push({ ...p, size: selectedSizes[id] });
    renderCart();
    toggleMenu('sideCart');
}

function renderCart() {
    const list = document.getElementById('cart-items');
    document.getElementById('cart-count').innerText = cart.length;
    if (cart.length === 0) {
        list.innerHTML = '<p class="text-xs opacity-40 italic text-center py-20 text-black">Your bag is empty.</p>';
        document.getElementById('cart-footer').classList.add('hidden');
    } else {
        document.getElementById('cart-footer').classList.remove('hidden');
        let total = 0;
        list.innerHTML = cart.map((item, i) => {
            total += item.price;
            return `<div class="flex space-x-4 border-b pb-4">
                <img src="${item.img}" class="w-12 h-16 object-cover bg-gray-100" alt="${item.name}">
                <div class="flex-grow">
                    <div class="flex justify-between text-xs font-bold uppercase"><span>${item.name}</span><button onclick="cart.splice(${i},1);renderCart()" class="text-red-500">X</button></div>
                    <p class="text-[10px] opacity-40 mt-1">Size: ${item.size} — $${item.price}.00</p>
                </div>
            </div>`;
        }).join('');
        document.getElementById('cart-total').innerText = `$${total}.00`;
    }
}

function setShipping(cost, id) {
    shippingCost = cost;
    document.querySelectorAll('.shipping-method').forEach(m => m.classList.remove('selected'));
    document.getElementById(id).classList.add('selected');
    updateSummary();
}

function updateSummary() {
    let subtotal = cart.reduce((acc, item) => acc + item.price, 0);
    document.getElementById('summary-subtotal').innerText = `$${subtotal}.00`;
    document.getElementById('summary-shipping').innerText = `$${shippingCost}.00`;
    document.getElementById('summary-total').innerText = `$${subtotal + shippingCost}.00`;
}

function processOrder(e) {
    e.preventDefault();
    alert("ORDER CONFIRMED!\n\nA tracking number will be sent to your email shortly.");
    cart = [];
    renderCart();
    closeAll();
}
