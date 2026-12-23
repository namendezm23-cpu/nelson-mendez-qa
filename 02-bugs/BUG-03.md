# BUG-03: El nombre y el apellido aceptan cualquier carácter en el checkout

**Severidad:** Baja · **Prioridad:** Baja · **Estado:** Nuevo
**Caso relacionado:** CHK-02
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, usuario standard_user

## Pasos para reproducir
1. Iniciar sesión con `standard_user` y clave `secret_sauce`.
2. Agregar un producto, abrir el carrito y hacer clic en "Checkout".
3. Nombre: `10`, Apellido: `Mendez`, Código postal: `1111`, y clic en "Continue".
4. Hacer clic en "Finish".

## Resultado esperado
El sitio rechaza un nombre formado solo por números y muestra un mensaje.

## Resultado actual
Acepta "10" como nombre y la compra avanza. El recibo muestra "10 Mendez". El nombre y el apellido aceptan cualquier carácter, mientras que el código postal sí rechaza las letras.

## Evidencia
![Recibo con nombre numérico](/01-manual/Capturas/bug-03-nombre-numerico.png)
