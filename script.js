document.addEventListener('DOMContentLoaded', () => {
  fetch('assets/productos.json')
    .then(res => res.json())
    .then(data => mostrarProductos(data));

  document.getElementById('form-contacto').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('mensaje-envio').textContent = '¡Gracias por contactarnos, te responderemos pronto!';
    e.target.reset();
  });
});

function mostrarProductos(productos) {
  const cont = document.getElementById('lista-productos');
  productos.forEach(p => {
    const div = document.createElement('div');
    div.className = 'producto';
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>${p.descripcion}</p>
      <p><strong>$${p.precio}</strong></p>
    `;
    cont.appendChild(div);
  });
}
