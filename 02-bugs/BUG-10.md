# BUG-10: Con error_user solo se pueden agregar tres productos al carrito

**Severidad:** Alta · **Prioridad:** Alta · **Estado:** Nuevo
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, usuario error_user
**Con standard_user:** todos los productos se agregan con un clic

## Pasos para reproducir
1. Iniciar sesión con `error_user` y clave `secret_sauce`.
2. En la lista de productos, hacer clic en "Add to cart" en cada uno de los seis productos.
3. Mirar el contador del carrito y abrir el carrito.

## Resultado esperado
Los seis productos se agregan y el contador marca 6.

## Resultado actual
Solo se pueden agregar Sauce Labs Onesie, Bike Light y Backpack. Los demás, como la camiseta roja, no se agregan.

## Evidencia
![Carrito con solo tres productos](/01-manual/Capturas/bug-10-error-agregar.png)
