# BUG-07: Con error_user el botón Finish no completa la compra

**Severidad:** Alta · **Prioridad:** Alta · **Estado:** Nuevo
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, usuario error_user
**Con standard_user:** la compra se completa con normalidad

## Pasos para reproducir
1. Iniciar sesión con `error_user` y clave `secret_sauce`.
2. Agregar Sauce Labs Onesie, Bike Light y Backpack.
3. Abrir el carrito y hacer clic en "Checkout".
4. Llenar Nombre: `Nelson Andres` y Código postal: `1111`. El apellido no se puede escribir (ver BUG-12). Clic en "Continue".
5. En el resumen, hacer clic en "Finish".

## Resultado esperado
Se completa la compra y aparece el mensaje de confirmación.

## Resultado actual
No pasa nada: el botón no responde, no hay mensaje y la compra no se realiza. El resumen sí es correcto: $7.99 + $9.99 + $29.99, impuesto $3.84 y total $51.81.

## Evidencia
![Resumen sin completar la compra](/01-manual/Capturas/bug-07-error-user-finish.png)
