# Pruebas de API y consultas SQL

## Pruebas de API con Postman
Colección de 8 peticiones contra JSONPlaceholder (https://jsonplaceholder.typicode.com), una API de práctica con datos falsos. SauceDemo no tiene una API pública.

| # | Petición | Qué verifica |
|---|---|---|
| 01 | GET /posts | Estado 200 y 100 publicaciones |
| 02 | GET /posts/99999 | Estado 404 (prueba negativa) |
| 03 | POST /posts | Estado 201 y un id nuevo |
| 04 | PUT /posts/1 | Estado 200 y el título cambió |
| 05 | DELETE /posts/1 | Estado 200 |
| 06 | GET /comments?postId=1 | Todos son de la publicación 1 |
| 07 | PATCH /posts/1 | Cambia el título y conserva el userId |
| 08 | GET /users | Trae 10 usuarios |

Resultado: 14 pruebas pasaron, 0 fallaron.

![Resultado en Postman](postman-resultado.png)

Archivo de la colección: `portafolio-qa-api.postman_collection.json`

Nota: JSONPlaceholder simula las escrituras (POST, PUT, DELETE) pero no guarda los cambios, y el borrado responde 200 en lugar de 204.

## Consultas SQL
Diez consultas sobre una base de práctica que armé con errores puestos a propósito (un pedido con total 0, un usuario duplicado, un pedido de un usuario que no existe y un total que no coincide con sus productos). Están en `consultas.sql`, cada una con su resultado esperado.

![Consulta 9](sql-consulta-9.png)

Nota: Estoy desempolvando conocimientos de SQL. Las consultas 1 a 3 las escribí yo; de la 4 a la 10 las redacté con ayuda de una IA, y ejecuté todas para comparar con el resultado esperado.
