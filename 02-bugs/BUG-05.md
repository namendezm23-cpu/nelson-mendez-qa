# BUG-05: El mensaje de error se corta dentro de la caja roja en ventanas anchas

**Severidad:** Baja · **Prioridad:** Baja · **Estado:** Nuevo
**Casos relacionados:** LOG-02 y LOG-07
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, ventana de 1526 px de ancho, zoom al 100%

## Pasos para reproducir
1. Abrir saucedemo.com con la ventana maximizada (1526 px de ancho).
2. Escribir `standard_user` y la clave `12345`.
3. Hacer clic en "Login".

## Resultado esperado
El mensaje de error se lee completo dentro de la caja roja, sin importar el ancho de la ventana.

## Resultado actual
El texto queda cortado arriba y abajo y no se alcanza a leer completo. Pasa también con el mensaje "You can only access '/inventory.html' when you are logged in".

## Observación
Con la ventana a 632 px de ancho, el mismo mensaje se lee completo en dos líneas. El problema depende del ancho: la caja no se adapta bien en ventanas anchas.

## Evidencia
Ventana de 1526 px, mensaje cortado:
![Mensaje cortado](/01-manual/Capturas/bug-05-mensaje-cortado.png)

Ventana de 632 px, mensaje completo:
![Mensaje completo](/01-manual/Capturas/bug-05b-mensaje-completo-ventana-angosta.png)
