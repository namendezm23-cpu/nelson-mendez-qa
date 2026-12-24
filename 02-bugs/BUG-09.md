# BUG-08: Con problem_user el apellido se escribe en el campo del nombre

**Severidad:** Media · **Prioridad:** Alta · **Estado:** Nuevo
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, usuario problem_user
**Con standard_user:** cada dato se escribe en su campo

## Pasos para reproducir
1. Iniciar sesión con `problem_user` y clave `secret_sauce`.
2. Agregar Sauce Labs Onesie, Bike Light y Backpack (ver BUG-09).
3. Abrir el carrito y hacer clic en "Checkout".
4. Hacer clic en el campo "Last Name" y escribir `Mendez`.

## Resultado esperado
El texto aparece en el campo "Last Name".

## Resultado actual
El texto aparece en el campo "First Name" y "Last Name" no recibe nada.

## Evidencia
![Apellido escrito en el campo del nombre](/01-manual/Capturas/bug-08-problema-apellido.png)
