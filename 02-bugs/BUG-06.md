# BUG-06: El Item total se muestra con decimales sin redondear

**Severidad:** Baja · **Prioridad:** Media · **Estado:** Nuevo
**Caso relacionado:** CHK-08
**Entorno:** Brave 1.101.67, Windows 11, https://www.saucedemo.com, usuario standard_user

## Pasos para reproducir
1. Iniciar sesión con `standard_user` y clave `secret_sauce`.
2. Agregar Sauce Labs Backpack, Bike Light, Bolt T-Shirt y Fleece Jacket.
3. Abrir el carrito y hacer clic en "Checkout".
4. Llenar los datos (por ejemplo Nelson Andres, Mendez, 1111) y clic en "Continue".
5. Mirar el "Item total" del resumen.

## Resultado esperado
$105.96

## Resultado actual
$105.96000000000001. El impuesto ($8.48) y el total ($114.44) se ven bien. En otra compra de 3 productos (suma $95.97), el Item total se vio correcto, así que el defecto aparece solo con ciertas combinaciones.

## Posible causa
Parece que el sitio suma los precios sin redondear el resultado a dos decimales. Es una suposición mía, ya que no vi el código.

## Evidencia
![Total con decimales](/01-manual/Capturas/bug-06-total-decimales.png)
