const productos = [
    // 20 DE AGUA - $10 (Imágenes jpg)
    { id: 1, nombre: "Limón Real", precio: 10, foto: "paleta1deagua.jpg", tipo: "Agua" },
    { id: 2, nombre: "Fresa Ácida", precio: 10, foto: "paleta2deagua.jpg", tipo: "Agua" },
    { id: 3, nombre: "Mango Chamoy", precio: 10, foto: "paleta3deagua.jpg", tipo: "Agua" },
    { id: 4, nombre: "Piña Menta", precio: 10, foto: "paleta4deagua.jpg", tipo: "Agua" },
    { id: 5, nombre: "Sandía Loca", precio: 10, foto: "paleta5deagua.jpg", tipo: "Agua" },
    { id: 6, nombre: "Tamarindo", precio: 10, foto: "paleta6deagua.jpg", tipo: "Agua" },
    { id: 7, nombre: "Jamaica", precio: 10, foto: "paleta7deagua.jpg", tipo: "Agua" },
    { id: 8, nombre: "Uva Dulce", precio: 10, foto: "paleta8deagua.jpg", tipo: "Agua" },
    { id: 9, nombre: "Guanábana", precio: 10, foto: "paleta9deagua.jpg", tipo: "Agua" },
    { id: 10, nombre: "Maracuyá", precio: 10, foto: "paleta10deagua.jpg", tipo: "Agua" },
    { id: 11, nombre: "Melón", precio: 10, foto: "paleta11deagua.jpg", tipo: "Agua" },
    { id: 12, nombre: "Pepino Limón", precio: 10, foto: "paleta12deagua.jpg", tipo: "Agua" },
    { id: 13, nombre: "Arándano", precio: 10, foto: "paleta13deagua.jpg", tipo: "Agua" },
    { id: 14, nombre: "Naranja Gold", precio: 10, foto: "paleta14deagua.jpg", tipo: "Agua" },
    { id: 15, nombre: "Kiwi", precio: 10, foto: "paleta15deagua.jpg", tipo: "Agua" },
    { id: 16, nombre: "Frambuesa", precio: 10, foto: "paleta16deagua.jpg", tipo: "Agua" },
    { id: 17, nombre: "Cereza", precio: 10, foto: "paleta17deagua.jpg", tipo: "Agua" },
    { id: 18, nombre: "Manzana Verde", precio: 10, foto: "paleta18deagua.jpg", tipo: "Agua" },
    { id: 19, nombre: "Toronja", precio: 10, foto: "paleta19deagua.jpg", tipo: "Agua" },
    { id: 20, nombre: "Lichi", precio: 10, foto: "paleta20deagua.jpg", tipo: "Agua" },

    // 20 DE LECHE - $12
    { id: 21, nombre: "Vainilla Clásica", precio: 12, foto: "paleta1deleche.jpg", tipo: "Leche" },
    { id: 22, nombre: "Chocolate", precio: 12, foto: "paleta2deleche.jpg", tipo: "Leche" },
    { id: 23, nombre: "Fresa Leche", precio: 12, foto: "paleta3deleche.jpg", tipo: "Leche" },
    { id: 24, nombre: "Cajeta", precio: 12, foto: "paleta4deleche.jpg", tipo: "Leche" },
    { id: 25, nombre: "Rompope", precio: 12, foto: "paleta5deleche.jpg", tipo: "Leche" },
    { id: 26, nombre: "Coco", precio: 12, foto: "paleta6deleche.jpg", tipo: "Leche" },
    { id: 27, nombre: "Café Latte", precio: 12, foto: "paleta7deleche.jpg", tipo: "Leche" },
    { id: 28, nombre: "Chicle Blue", precio: 12, foto: "paleta8deleche.jpg", tipo: "Leche" },
    { id: 29, nombre: "Arroz Leche", precio: 12, foto: "paleta9deleche.jpg", tipo: "Leche" },
    { id: 30, nombre: "Plátano", precio: 12, foto: "paleta10deleche.jpg", tipo: "Leche" },
    { id: 31, nombre: "Capuchino", precio: 12, foto: "paleta11deleche.jpg", tipo: "Leche" },
    { id: 32, nombre: "Menta Choc", precio: 12, foto: "paleta12deleche.jpg", tipo: "Leche" },
    { id: 33, nombre: "Galleta", precio: 12, foto: "paleta13deleche.jpg", tipo: "Leche" },
    { id: 34, nombre: "Canela", precio: 12, foto: "paleta14deleche.jpg", tipo: "Leche" },
    { id: 35, nombre: "Yogurt Fresa", precio: 12, foto: "paleta15deleche.jpg", tipo: "Leche" },
    { id: 36, nombre: "Dulce Leche", precio: 12, foto: "paleta16deleche.jpg", tipo: "Leche" },
    { id: 37, nombre: "Caramelo", precio: 12, foto: "paleta17deleche.jpg", tipo: "Leche" },
    { id: 38, nombre: "Bombón", precio: 12, foto: "paleta18deleche.jpg", tipo: "Leche" },
    { id: 39, nombre: "Mantequilla", precio: 12, foto: "paleta19deleche.jpg", tipo: "Leche" },
    { id: 40, nombre: "Leche Condensada", precio: 12, foto: "paleta20deleche.jpg", tipo: "Leche" },

    // 20 DE CREMA - $18
    { id: 41, nombre: "Cookies & Cream", precio: 18, foto: "paleta1decrema.jpg", tipo: "Crema" },
    { id: 42, nombre: "Pistacho", precio: 18, foto: "paleta2decrema.jpg", tipo: "Crema" },
    { id: 43, nombre: "Nuez Castilla", precio: 18, foto: "paleta3decrema.jpg", tipo: "Crema" },
    { id: 44, nombre: "Queso Zarzamora", precio: 18, foto: "paleta4decrema.jpg", tipo: "Crema" },
    { id: 45, nombre: "Mamey", precio: 18, foto: "paleta5decrema.jpg", tipo: "Crema" },
    { id: 46, nombre: "Ferrero Rocher", precio: 18, foto: "paleta6decrema.jpg", tipo: "Crema" },
    { id: 47, nombre: "Nutella Cream", precio: 18, foto: "paleta7decrema.jpg", tipo: "Crema" },
    { id: 48, nombre: "Tiramisú", precio: 18, foto: "paleta8decrema.jpg", tipo: "Crema" },
    { id: 49, nombre: "Pay Limón", precio: 18, foto: "paleta9decrema.jpg", tipo: "Crema" },
    { id: 50, nombre: "Selva Negra", precio: 18, foto: "paleta10decrema.jpg", tipo: "Crema" },
    { id: 51, nombre: "Brownie", precio: 18, foto: "paleta11decrema.jpg", tipo: "Crema" },
    { id: 52, nombre: "Almendra", precio: 18, foto: "paleta12decrema.jpg", tipo: "Crema" },
    { id: 53, nombre: "Frutos Rojos", precio: 18, foto: "paleta13decrema.jpg", tipo: "Crema" },
    { id: 54, nombre: "Huevo Kinder", precio: 18, foto: "paleta14decrema.jpg", tipo: "Crema" },
    { id: 55, nombre: "Taro Real", precio: 18, foto: "paleta15decrema.jpg", tipo: "Crema" },
    { id: 56, nombre: "Red Velvet", precio: 18, foto: "paleta16decrema.jpg", tipo: "Crema" },
    { id: 57, nombre: "Mascarpone", precio: 18, foto: "paleta17decrema.jpg", tipo: "Crema" },
    { id: 58, nombre: "Crema Irlandesa", precio: 18, foto: "paleta18decrema.jpg", tipo: "Crema" },
    { id: 59, nombre: "Baileys", precio: 18, foto: "paleta19decrema.jpg", tipo: "Crema" },
    { id: 60, nombre: "Choco-Avellana", precio: 18, foto: "paleta20decrema.jpg", tipo: "Crema" }
];

let carrito = [];

function entrarALaApp() { document.getElementById('welcome-screen').classList.add('fade-out'); }
function volverAPortada() { document.getElementById('welcome-screen').classList.remove('fade-out'); }
function toggleCart() { document.getElementById('shopping-cart').classList.toggle('cart-hidden'); }

const container = document.getElementById('paleta-container');
productos.forEach(p => {
    let claseColor = p.tipo.toLowerCase();
    container.innerHTML += `
        <div class="card ${claseColor}">
            <div class="card-inner">
                <div class="card-front">
                    <small style="color:#777; font-weight:bold">${p.tipo.toUpperCase()}</small>
                    <img src="${p.foto}" class="paleta-img" alt="${p.nombre}">
                    <h3 style="font-size:14px; text-align:center; padding:0 10px">${p.nombre}</h3>
                </div>
                <div class="card-back">
                    <h4>${p.nombre}</h4>
                    <p style="font-size:1.2rem; font-weight:bold">$${p.precio}</p>
                    <button onclick="agregar(${p.id})">Agregar 🛒</button>
                </div>
            </div>
        </div>`;
});

function agregar(id) { carrito.push(productos.find(p => p.id === id)); actualizar(); }
function eliminar(index) { carrito.splice(index, 1); actualizar(); }

function actualizar() {
    const lista = document.getElementById('cart-items-list');
    let total = 0; lista.innerHTML = "";
    carrito.forEach((item, i) => {
        total += item.precio;
        lista.innerHTML += `<div class="cart-item"><span>${item.nombre}</span><button onclick="eliminar(${i})" style="border:none; cursor:pointer; background:none; font-size:1.2rem">🗑️</button></div>`;
    });
    document.getElementById('cart-total').innerText = total.toFixed(2);
    document.getElementById('cart-count').innerText = carrito.length;
}

function finalizarCompra() {
    if (carrito.length === 0) return alert("El pedido está vacío.");
    const total = document.getElementById('cart-total').innerText;
    const fecha = new Date().toLocaleString();
    const itemsHTML = carrito.map(i => `<div style="display:flex; justify-content:space-between; margin:5px 0;"><span>${i.nombre}</span> <span>$${i.precio.toFixed(2)}</span></div>`).join('');
    const ventanaTicket = window.open('', 'PRINT', 'height=600,width=400');
    ventanaTicket.document.write(`<html><head><title>Ticket</title><style>body { font-family: 'Courier New', monospace; padding: 20px; }.t-box { border: 1px solid #000; padding: 10px; width: 280px; margin: auto; }@media print { .no-print { display: none; } }</style></head><body><div class="t-box"><h2 style="text-align:center">Paletería David</h2><p style="text-align:center">${fecha}</p><hr>${itemsHTML}<hr><h3 style="text-align:right">TOTAL: $${total}</h3><button class="no-print" onclick="window.print()" style="width:100%; padding:10px; background:#2ecc71; color:#fff; border:none; margin-top:10px;">IMPRIMIR</button></div></body></html>`);
    ventanaTicket.document.close();
    carrito = []; actualizar(); toggleCart();
}