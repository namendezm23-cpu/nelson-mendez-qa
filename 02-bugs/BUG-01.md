# BUG-01: Se puede completar una compra con el carrito vacío

**Severidad:** Media · **Prioridad:** Alta · **Estado:** Nuevo
**Caso relacionado:** CHK-07
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, usuario standard_user

## Pasos para reproducir
1. Iniciar sesión con `standard_user` y clave `secret_sauce`.
2. Sin agregar productos, abrir el carrito.
3. Hacer clic en "Checkout".
4. Nombre: Nelson Andres, Apellido: Mendez, Código postal: 1111, y clic en "Continue".
5. Hacer clic en "Finish".

## Resultado esperado
El sistema no deja avanzar con el carrito vacío y avisa que se debe agregar al menos un producto.

## Resultado actual
Permite llegar al resumen de compra y finalizar la orden con un total de $0.00.

## Por qué esa severidad
No rompe el sitio ni pierde datos (severidad Media), pero afecta el flujo central de una tienda y un cliente real lo notaría (prioridad Alta).

## Evidencia
![Resumen con total $0.00](/01-manual/Capturas/bug-01-orden-vacia.png)
