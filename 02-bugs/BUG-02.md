# BUG-02: La foto del Onesie se ve recortada en Dynamic Catalog

**Severidad:** Baja · **Prioridad:** Baja · **Estado:** Nuevo
**Caso relacionado:** PRD-04
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, usuario standard_user

## Pasos para reproducir
1. Iniciar sesión con `standard_user` y clave `secret_sauce`.
2. Abrir el menú de tres líneas y entrar a "Dynamic Catalog".
3. Ubicar el producto "Sauce Labs Onesie" y comparar su foto con la de "All Items".

## Resultado esperado
La foto se ve con el mismo encuadre en las dos pantallas.

## Resultado actual
En Dynamic Catalog la foto aparece recortada y ampliada. En la lista normal se ve completa. Es la misma imagen con distinto encuadre.

## Evidencia
![Onesie recortado](/01-manual/Capturas/bug-02-onesie-recortado.png)
