# Automatización de pruebas con Playwright: SauceDemo

Automaticé seis de los casos que diseñé en las pruebas manuales (carpeta `01-manual`), usando JavaScript y Playwright. El sitio es SauceDemo, un sitio de práctica: https://www.saucedemo.com

## Qué cubre

| Test | Qué verifica | Caso manual |
|---|---|---|
| LOG-01 | Login válido con standard_user | LOG-01 |
| LOG-02 | Clave incorrecta muestra el mensaje de error | LOG-02 |
| CAR-01 | Agregar un producto actualiza el contador del carrito | CAR-01 |
| CAR-04 | Quitar un producto desde el carrito | CAR-04 |
| CHK-01 | Checkout sin nombre muestra "First Name is required" | CHK-01 |
| CHK-05 | Compra completa muestra "Thank you for your order!" | CHK-05 |

## Cómo está organizado

```
pages/LoginPage.js     Page Object del login (selectores y acciones en un solo lugar)
tests/login.spec.js    Tests de login
tests/compra.spec.js   Tests de carrito y checkout
playwright.config.js   Configuración
```

Usé el patrón **Page Object** para no repetir el login en cada test: si cambia la página, se corrige un solo archivo.

## Cómo ejecutarlo

```
npm install
npx playwright install
npx playwright test --workers=1
npx playwright show-report
```

## Resultado

Los 6 tests pasan en Chromium, Firefox y WebKit (18 de 18) corriendo con un solo worker.

![Reporte de Playwright](playwright-reporte.png)

**Nota:** la primera vez que corrí los 18 a la vez, 7 fallaron por tiempo agotado. Al correrlos con un worker pasaron todos, así que lo atribuyo a que mi computador se saturó. No lo investigué más a fondo.

## Siguientes pasos
- Más tests: productos, orden y casos con otros usuarios.
- Pruebas de API con Postman.
