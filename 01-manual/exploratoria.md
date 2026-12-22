# Explorando SauceDemo

Después de escribir los casos de prueba me dieron ganas de explorar el sitio por mi cuenta. Lo que más me llamó la atención fue que se puede completar una compra con el carrito vacío.

Probé entre el 20 y el 22 de diciembre de 2026 con standard_user, en Brave 1.101.67 y Windows 11. Recorrí el login, el menú, los botones atrás y adelante, el catálogo, el carrito y el checkout.

## Bugs que reporté
- **BUG-01:** se completa una compra con el carrito vacío
- **BUG-02:** la foto del Onesie sale recortada en Dynamic Catalog
- **BUG-03:** el nombre acepta cualquier carácter (el código postal sí rechaza letras)
- **BUG-04:** nombre y apellido no tienen límite de longitud
- **BUG-05:** el mensaje de error se corta dentro de la caja roja
- **BUG-06:** el Item total muestra decimales sin redondear

## Cosas que dudé en reportar
La "T-Shirt (Red)" muestra una prenda de manga larga, más anaranjada que roja. Pensé que el color podía pasar por rojo, pero igual me pareció curioso que el nombre diga camiseta y la imagen sea un saco.

Con la sesión iniciada, el botón atrás muestra el login, y si vuelvo hacia adelante regreso a la sesión. Tiene sentido, porque nunca se cerró. Pero me pareció curioso porque puede hacerte creer que cerraste sesión, y alguien podría entrar a tu cuenta con la flecha adelante. No lo consideré un bug.

## Lo que me falta
Reset App State, el enlace About, los otros usuarios (problem, error, visual y performance_glitch) y agregar productos desde Dynamic Catalog.

Me sorprendió lo interesante que es probar software. No es complicado: se trata de orden, organización y de conocer los términos.
