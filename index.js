import { Producto } from './classes/Producto.js';

const form = document.getElementById('formularioProductos');
const cuerpoTabla = document.getElementById('Productos');

function renderizarTabla() {
  cuerpoTabla.innerHTML = '';
  Producto.items.forEach(producto => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">${producto.codigo}</td>
      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">${producto.nombre}</td>
      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">$${producto.precio.toFixed(2)}</td>
      <td class="px-6 py-4 whitespace-nowrap text-sm">
        <button class="eliminar text-red-600 hover:text-red-900 font-medium" data-codigo="${producto.codigo}">Eliminar</button>
      </td>
    `;
    cuerpoTabla.appendChild(fila);
  });

  // Escuchar boton eliminar 
  document.querySelectorAll('.eliminar').forEach(boton => {
    boton.addEventListener('click', (e) => {
      const codigo = e.target.dataset.codigo;
      Producto.eliminar(codigo);
      renderizarTabla();
    });
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const codigo = document.getElementById('codigo').value.trim();
  const nombre = document.getElementById('nombre').value.trim();
  const precio = document.getElementById('precio').value;

  const nuevoProducto = new Producto(codigo, nombre, precio);
  Producto.agregar(nuevoProducto);

  form.reset();
  renderizarTabla();
});


renderizarTabla();