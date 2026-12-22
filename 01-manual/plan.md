# Plan de pruebas: SauceDemo

**Autor:** Nelson Méndez · **Fecha:** 20/12/2026 · **Actualizado:** 22/12/2026 · **Versión:** 1.1

## 1. Objetivo
Este plan documenta las pruebas que hice sobre SauceDemo, un sitio de práctica, como parte de mi portafolio de QA. Quiero comprobar que el flujo de compra (login, catálogo, carrito y checkout) funciona como se espera, y mostrar cómo planeo, ejecuto y reporto pruebas.

## 2. Alcance
- Inicio de sesión con distintos tipos de usuario
- Listado, orden y detalle de productos
- Agregar y quitar productos del carrito
- Proceso de checkout (datos, resumen, confirmación)

## 3. Fuera de alcance
- Pruebas de carga con muchos usuarios (solo observo la lentitud percibida con performance_glitch_user)
- Pruebas de seguridad avanzadas
- Pruebas en dispositivos móviles reales

## 4. Estrategia
**Tipo de pruebas:** manuales, de caja negra (solo desde la interfaz, sin ver el código).
- Pruebas funcionales del flujo de compra
- Pruebas negativas (datos vacíos o inválidos)
- Exploración libre del sitio, más allá de los casos escritos
- Observaciones visuales y de usabilidad

**Técnicas de diseño de casos:** partición de equivalencia, valores límite y adivinar errores.

**Reporte:** cada defecto con pasos, severidad, prioridad y evidencia.

## 5. Entorno
- URL: https://www.saucedemo.com
- Navegador: Brave 1.101.67 en Windows 11
- Usuarios: standard_user, locked_out_user, problem_user,
  performance_glitch_user, error_user y visual_user (clave: secret_sauce)

## 6. Riesgos
- SauceDemo es un sitio de práctica y puede no reflejar cómo se trabaja en un entorno laboral real (requisitos escritos, equipo, herramientas).
- No tenía requisitos escritos, así que el resultado esperado de varios casos lo definí con mi propio criterio.
- El sitio es una demo pública: puede cambiar sin aviso.
- Algunos usuarios tienen fallos intencionales que pueden bloquear partes del flujo.

## 7. Criterios de entrada y salida
- **Entrada:** el sitio carga y tengo los usuarios de prueba.
- **Salida:** se ejecutaron todos los casos y todos los defectos
  encontrados están reportados con evidencia.

## 8. Entregables
Casos de prueba, reportes de defectos, capturas de evidencia y notas de exploración.
