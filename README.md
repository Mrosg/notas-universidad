# Sistema de Notas Universitarias

Aplicación web para gestionar y visualizar calificaciones universitarias. Permite registrar notas por asignatura y tipo de evaluación, calcular promedios ponderados automáticamente y explorar el rendimiento académico a través de gráficos interactivos (barras, líneas, circular y evolución temporal). Los datos se almacenan localmente en el navegador sin necesidad de cuenta ni conexión a internet.

Construida con React, Tailwind CSS y Recharts.

---

## Funcionamiento de datos (JSON)

Los datos se guardan en `localStorage` bajo la clave `notas-universitarias` como un array de objetos JSON. Cada nota tiene la siguiente estructura:

```json
{
  "id": 1700000000000,
  "asignatura": "Matemáticas",
  "tipo": "examen",
  "nota": 7.5,
  "descripcion": "Examen parcial tema 3",
  "fecha": "2026-02-23"
}
```

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | number | Timestamp usado como identificador único |
| `asignatura` | string | Nombre de la asignatura |
| `tipo` | string | Tipo de evaluación: `aprendizaje`, `continua`, `controles`, `examen` |
| `nota` | number | Calificación de 0 a 10 |
| `descripcion` | string | Descripción opcional de la evaluación |
| `fecha` | string | Fecha en formato `YYYY-MM-DD` |

El promedio de cada asignatura se calcula ponderando cada tipo:

```
Promedio = (aprendizaje × 0.2) + (continua × 0.3) + (controles × 0.2) + (examen × 0.3)
```

Para acceder o modificar los datos manualmente, abre las herramientas de desarrollador del navegador y ejecuta:

```js
// Ver todos los datos
JSON.parse(localStorage.getItem('notas-universitarias'))

// Limpiar todos los datos
localStorage.removeItem('notas-universitarias')
```
