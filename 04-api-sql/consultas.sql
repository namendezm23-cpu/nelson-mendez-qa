-- Base de práctica propia (no es la base real de SauceDemo), con errores puestos a propósito.
-- Tablas: usuarios, productos, pedidos, items_pedido

-- 1. Usuarios bloqueados
-- QA: confirmar quién no debería poder entrar.
-- Esperado: 1 fila (locked_out_user)
SELECT * FROM usuarios WHERE estado = 'bloqueado';

-- 2. Productos con precio mayor a 20
-- Esperado: 2 filas (Backpack 29.99 y Fleece Jacket 49.99)
SELECT * FROM productos WHERE precio > 20;

-- 3. Pedidos con total 0 (relacionado con mi BUG-01: compra con carrito vacío)
-- Esperado: 1 fila (pedido 3)
SELECT * FROM pedidos WHERE total = 0;

-- 4. Productos sin precio
-- NULL significa "sin valor"; se busca con IS NULL, no con = NULL.
-- Esperado: 1 fila (Producto sin precio)
SELECT * FROM productos WHERE precio IS NULL;

-- 5. Usuarios duplicados
-- Agrupa por nombre y muestra los que aparecen más de una vez.
-- Esperado: standard_user con 2
SELECT usuario, COUNT(*) AS veces
FROM usuarios
GROUP BY usuario
HAVING COUNT(*) > 1;

-- 6. Productos de mayor a menor precio
-- Esperado: Fleece 49.99, Backpack 29.99, Bolt 15.99, Red 15.99, Bike Light 9.99, Onesie 7.99
SELECT nombre, precio
FROM productos
WHERE precio IS NOT NULL
ORDER BY precio DESC;

-- 7. Pedidos de un usuario que no existe
-- LEFT JOIN conserva todos los pedidos; si no hay usuario, u.id queda vacío.
-- Esperado: 1 fila (pedido 5, usuario 99)
SELECT p.id, p.usuario_id
FROM pedidos p
LEFT JOIN usuarios u ON p.usuario_id = u.id
WHERE u.id IS NULL;

-- 8. Pedidos sin ningún producto
-- Esperado: 1 fila (pedido 3)
SELECT p.id
FROM pedidos p
LEFT JOIN items_pedido i ON i.pedido_id = p.id
WHERE i.id IS NULL;

-- 9. Total del pedido distinto de la suma de sus productos
-- Esperado: 1 fila (pedido 2: total 40.00 y suma 47.97)
SELECT p.id, p.total, SUM(i.cantidad * i.precio_unitario) AS suma_items
FROM pedidos p
JOIN items_pedido i ON i.pedido_id = p.id
GROUP BY p.id, p.total
HAVING ROUND(p.total, 2) <> ROUND(SUM(i.cantidad * i.precio_unitario), 2);

-- 10. Precio cobrado distinto del precio del producto
-- Esperado: 0 filas. Aquí no encontrar nada significa que todo coincide.
SELECT i.id, pr.nombre, i.precio_unitario, pr.precio
FROM items_pedido i
JOIN productos pr ON pr.id = i.producto_id
WHERE i.precio_unitario <> pr.precio;
