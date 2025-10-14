export class Producto {

  
  constructor(codigo, nombre, precio) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.precio = parseFloat(precio);
  }

  static items = [];

  static agregar(producto) {
    this.items.push(producto);
  }

  static eliminar(codigo) {
    this.items = this.items.filter(p => p.codigo !== codigo);
  }
}