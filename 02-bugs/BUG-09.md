# BUG-09: Con problem_user solo se pueden agregar tres productos al carrito

**Severidad:** Alta · **Prioridad:** Alta · **Estado:** Nuevo
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, usuario problem_user
**Con standard_user:** todos los productos se agregan con un clic

## Pasos para reproducir
1. Iniciar sesión con `problem_user` y clave `secret_sauce`.
2. En la lista de productos, hacer clic en "Add to cart" de Bike Light, Backpack y Test.allTheThings() T-Shirt (Red).
3. Mirar el contador del carrito.

## Resultado esperado
Los tres productos se agregan y el contador marca 3.

## Resultado actual
La camiseta roja no se agrega. Solo se lograron agregar Sauce Labs Onesie, Bike Light y Backpack, y a veces fueron necesarios varios clics.

## Evidencia
![Carrito con solo tres productos posibles](/01-manual/Capturas/bug-09-problema-agregar.png)
