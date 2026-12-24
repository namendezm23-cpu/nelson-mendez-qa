# Matriz de severidad y prioridad

Así clasifiqué los defectos de SauceDemo. Son dos preguntas distintas:

- **Severidad:** qué tan grave es el daño técnico o funcional.
- **Prioridad:** qué tan pronto debería arreglarse.

## Severidad

| Nivel | Cuándo lo uso | Ejemplo de mis reportes |
|---|---|---|
| **Alta** | Bloquea una función central o muestra información que engaña al usuario | BUG-07: con error_user el botón Finish no completa la compra |
| **Media** | La función existe pero falla en parte, o se puede completar el flujo con datos que no deberían ser válidos | BUG-01: se completa una compra con el carrito vacío |
| **Baja** | Defecto visual o de formato que no impide usar el sitio | BUG-05: el mensaje de error se corta en la caja roja |

## Prioridad

| Nivel | Cuándo lo uso | Ejemplo de mis reportes |
|---|---|---|
| **Alta** | Afecta el flujo de compra y se debería corregir primero | BUG-12: con error_user no se puede escribir el apellido |
| **Media** | Se nota, pero hay forma de seguir usando el sitio | BUG-06: el Item total muestra decimales sin redondear |
| **Baja** | Puede esperar | BUG-19: el ícono del carrito se ve torcido |

## Dónde cae cada uno de los 22 bugs

| | Prioridad Alta | Prioridad Media | Prioridad Baja |
|---|---|---|---|
| **Severidad Alta** | BUG-07, BUG-09, BUG-10, BUG-17 | | |
| **Severidad Media** | BUG-01, BUG-08, BUG-11, BUG-12 | BUG-13, BUG-14, BUG-15, BUG-16, BUG-18, BUG-22 | |
| **Severidad Baja** | | BUG-06, BUG-21 | BUG-02, BUG-03, BUG-04, BUG-05, BUG-19, BUG-20 |

## Casos donde severidad y prioridad no coinciden

- **BUG-01 (carrito vacío): severidad Media, prioridad Alta.** No rompe el sitio ni pierde datos, pero una tienda no debería dejar comprar sin productos, y es parte del flujo central.
- **BUG-06 (decimales en el total): severidad Baja, prioridad Media.** El valor es correcto y solo se ve mal, pero aparece justo en la pantalla de pago y resta confianza.
- **BUG-21 (botón Checkout arriba): severidad Baja, prioridad Media.** El botón existe y funciona, pero no está donde el usuario lo espera.

## Nota
Esta clasificación es mi criterio como tester. En un equipo real la prioridad final la decide quien define el producto, junto con el equipo de desarrollo.
