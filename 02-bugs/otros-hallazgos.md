# Otros hallazgos por usuario

Hallazgos con `problem_user`, `error_user`, `visual_user` y `performance_glitch_user`, comparados contra `standard_user`. Son usuarios de práctica con fallos intencionales. Los reportes completos de los más graves son BUG-07, BUG-08, BUG-09 y BUG-10.

**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, clave `secret_sauce`

| Bug | Usuario | Qué pasa | Con standard_user | Severidad / Prioridad |
|---|---|---|---|---|
| BUG-11 | problem_user | El detalle de un producto muestra otro. Ejemplo: la luz de $9.99 abre la camiseta de $15.99, y la camiseta roja abre la mochila de $29.99 | El detalle es el del producto elegido | Media / Alta |
| BUG-12 | error_user | En el checkout no se puede escribir el apellido y el sitio tampoco lo pide. Con nombre y código postal permite continuar | Se escribe y se exige | Media / Alta |
| BUG-13 | problem_user | El menú de orden no ordena en ninguna de sus opciones | Ordena bien | Media / Media |
| BUG-14 | error_user | Al ordenar aparece "Sorting is broken! This error has been reported to Backtrace." | Ordena sin mensaje | Media / Media |
| BUG-15 | problem_user | Las fotos de la lista muestran un perro con una pelota | Cada producto tiene su foto | Media / Media |
| BUG-16 | problem_user | Remove no funciona desde la lista ni desde el detalle. Desde el carrito sí | Funciona en todas | Media / Media |
| BUG-17 | visual_user | Los precios de la lista no coinciden con los reales (ver tabla abajo) | Precios correctos | Alta / Alta |
| BUG-18 | visual_user | El primer producto de la lista siempre muestra la foto del perro con la pelota. En el detalle se ve la foto correcta | Foto correcta | Media / Media |
| BUG-19 | visual_user | El ícono del carrito y el menú de tres líneas se ven torcidos. En ventana angosta el carrito queda flotando | Bien alineados | Baja / Baja |
| BUG-20 | visual_user | En ventanas angostas el título se alinea a la derecha y los botones se ven desalineados | Alineado a la izquierda | Baja / Baja |
| BUG-21 | visual_user | El botón Checkout aparece arriba, junto al ícono del carrito, y no en su lugar habitual de la página del carrito | El botón está debajo de la lista de productos | Baja / Media |
| BUG-22 | performance_glitch_user | Varias acciones tardan de 5 a 7 segundos (ver tabla abajo) | Menos de 1 segundo | Media / Media |

## Precios en la lista con visual_user

| Producto | visual_user (lista) | standard_user |
|---|---|---|
| Sauce Labs Backpack | $78.78 | $29.99 |
| Sauce Labs Bike Light | $27.43 | $9.99 |
| Sauce Labs Bolt T-Shirt | $22.31 | $15.99 |
| Sauce Labs Fleece Jacket | $92.10 | $49.99 |
| Sauce Labs Onesie | $18.91 | $7.99 |
| Test.allTheThings() T-Shirt (Red) | $2.46 | $15.99 |

Al abrir el detalle de cada producto sí aparece el precio real.

## Tiempos con performance_glitch_user (cronómetro del celular)

| Acción | performance_glitch_user | standard_user |
|---|---|---|
| Login | unos 6 s | menos de 1 s |
| Volver del detalle a la lista | unos 5.5 s | menos de 1 s |
| Usar el filtro de orden | unos 5.5 s | menos de 1 s  |
| Desde la confirmación de compra, volver a la lista y usar la flecha atrás | unos 7 s | menos de 1 s  |

## Observaciones
- Con `visual_user` el filtro ordena igual que con `standard_user`, usando los precios reales, así que la lista se ve desordenada frente a los precios mostrados.
- Con `visual_user` el contador del carrito, agregar y quitar productos sí funcionan.
- `locked_out_user` se bloquea como se espera (caso LOG-06).

## Evidencia

### BUG-17: precios de la lista distintos a los reales (visual_user)
Lista con precios incorrectos:
![Lista de visual_user con precios incorrectos](/01-manual/Capturas/bug-17-visual-lista.png)

Detalle del mismo producto con el precio real:
![Detalle con el precio real](/01-manual/Capturas/bug-17-visual-precios.png)

### BUG-21: botón Checkout en otra ubicación (visual_user)
![Carrito con el botón Checkout arriba](/01-manual/Capturas/bug-21-visual-sin-checkout.png)
