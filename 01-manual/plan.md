# Plan de pruebas: SauceDemo

**Autor:** Nelson Méndez · **Fecha:** 20/12/2026 · **Versión:** 1.0

## 1. Objetivo
Verificar que las funciones principales de compra de SauceDemo
(login, catálogo, carrito y checkout) funcionan según lo esperado
y documentar los defectos encontrados.

## 2. Alcance
- Inicio de sesión con distintos tipos de usuario
- Listado, orden y detalle de productos
- Agregar y quitar productos del carrito
- Proceso de checkout (datos, resumen, confirmación)

## 3. Fuera de alcance
- Pruebas de carga o rendimiento con muchos usuarios
- Pruebas de seguridad avanzadas
- Pruebas en dispositivos móviles reales

## 4. Estrategia
- Pruebas funcionales manuales basadas en casos diseñados
- Pruebas exploratorias (sesión de 45 minutos)
- Casos positivos (flujo correcto) y negativos (datos inválidos)

## 5. Entorno
- URL: https://www.saucedemo.com
- Navegador: Brave 1.101.67 en Windows 11
- Usuarios: standard_user, locked_out_user, problem_user,
  performance_glitch_user (clave: secret_sauce)

## 6. Riesgos
- El sitio es una demo pública: puede cambiar sin aviso.
- Algunos usuarios tienen fallos intencionales que pueden
  bloquear partes del flujo.

## 7. Criterios de entrada y salida
- **Entrada:** el sitio carga y tengo los usuarios de prueba.
- **Salida:** se ejecutaron todos los casos y todos los defectos
  encontrados están reportados con evidencia.

## 8. Entregables
Casos de prueba, reportes de defectos y resumen de ejecución.
