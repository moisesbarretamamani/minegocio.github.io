//asegura de que los html ya esten cargados
document.addEventListener('DOMContentLoaded', () => {

    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    const productosContainer = document.querySelector('#productos-container');
    const carritoContainer = document.querySelector('#carrito-container');
    const carritoTotalSpan = document.querySelector('#carrito-total');
    const btnVaciar = document.querySelector('#btn-vaciar');

    cargarEventListeners();
    function cargarEventListeners() {
        if (productosContainer) {
            productosContainer.addEventListener('click', agregarProducto);
        }
        if (btnVaciar) {
            btnVaciar.addEventListener('click', vaciarCarrito);
        }
    }

    function agregarProducto(evento) {
        if (evento.target.classList.contains('btn-agregar')) {
            const productoDataSet = evento.target.dataset;
            const infoProducto = {
                id: productoDataSet.id,
                nombre: productoDataSet.nombre,
                precio: parseFloat(productoDataSet.precio)
            };
            const existe = carrito.some(producto => producto.id === infoProducto.id);

            if (existe) {
                carrito = carrito.map(producto => {
                    if (producto.id === infoProducto.id) {
                        producto.cantidad++;
                        return producto;
                    } else {
                        return producto;
                    }
                });
            } else {
                infoProducto.cantidad = 1;
                carrito.push(infoProducto);
            }
            feedbackProductoAñadido(evento.target);
            guardarEnStorage();
            renderizarCarrito();
        }
    }

    function vaciarCarrito() {
        carrito = []; 
        guardarEnStorage(); 
        renderizarCarrito();
    }

    function renderizarCarrito() {
        if (!carritoContainer) {
            return;
        }
        carritoContainer.innerHTML = ''; 
        if (carrito.length === 0) {
            carritoContainer.innerHTML = '<p>Tu carrito está vacío. ¡Añade productos desde el catálogo!</p>';
            carritoTotalSpan.textContent = '0.00';
            return; 
        }
        let total = 0;

        carrito.forEach(producto => {
            const divProducto = document.createElement('div');
            divProducto.classList.add('carrito-item'); 
            
            divProducto.innerHTML = `
                <p class="item-nombre">${producto.nombre}</p>
                <p class="item-info">Cantidad: ${producto.cantidad}</p>
                <p class="item-info">Subtotal: Bs. ${(producto.precio * producto.cantidad).toFixed(2)}</p>
            `;
            
            carritoContainer.appendChild(divProducto);
            
            total += producto.precio * producto.cantidad;
        });

        carritoTotalSpan.textContent = total.toFixed(2);
    }

    function guardarEnStorage() {
        localStorage.setItem('carrito', JSON.stringify(carrito));
    }
    function feedbackProductoAñadido(boton) {
        const textoOriginal = boton.innerHTML;
        
        boton.innerHTML = '¡Añadido! <i class="fas fa-check"></i>';
        boton.disabled = true;
        boton.classList.add('agregado'); 
        setTimeout(() => {
            boton.innerHTML = textoOriginal;
            boton.disabled = false;
            boton.classList.remove('agregado');
        }, 1500);
    }
    renderizarCarrito();

});