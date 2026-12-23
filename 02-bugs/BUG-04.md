# BUG-04: El nombre y el apellido no tienen límite de longitud

**Severidad:** Baja · **Prioridad:** Baja · **Estado:** Nuevo
**Caso relacionado:** CHK-03
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, usuario standard_user

## Pasos para reproducir
1. Iniciar sesión con `standard_user` y clave `secret_sauce`.
2. Agregar un producto, abrir el carrito y hacer clic en "Checkout".
3. Nombre y apellido: un texto aleatorio de 258 caracteres. Código postal: `1111`.
4. Clic en "Continue" y luego en "Finish".

## Resultado esperado
El sitio limita la longitud o muestra un mensaje de error.

## Resultado actual
No limita la longitud ni muestra ningún mensaje. El recibo imprime el texto completo. El diseño no se rompe: el texto baja de línea.

## Evidencia
![Recibo con nombre largo](/01-manual/Capturas/bug-04-nombre-largo.png)
