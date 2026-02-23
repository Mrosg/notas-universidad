# 📚 Sistema de Notas Universitarias

Aplicación web para gestionar y visualizar tus calificaciones universitarias con gráficos interactivos.

## 🚀 Instalación

### Opción 1: Crear proyecto nuevo

```bash
# Crear el proyecto con Vite
npm create vite@latest notas-universidad -- --template react

# Entrar al directorio
cd notas-universidad

# Instalar todas las dependencias
npm install recharts lucide-react tailwindcss postcss autoprefixer

# Inicializar Tailwind CSS
npx tailwindcss init -p
```

### Opción 2: Usar los archivos proporcionados

```bash
# Crear directorio del proyecto
mkdir notas-universidad
cd notas-universidad

# Copiar todos los archivos proporcionados a este directorio
# (package.json, tailwind.config.js, postcss.config.js, index.html)

# Crear la carpeta src y copiar los archivos de código
mkdir src
# Copiar App.jsx, main.jsx, index.css a la carpeta src/

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## 📋 Estructura del Proyecto

```
notas-universidad/
├── src/
│   ├── App.jsx           # Componente principal
│   ├── main.jsx          # Punto de entrada
│   └── index.css         # Estilos con Tailwind
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## ✨ Características

### Gestión de Notas
- ✅ Agregar notas por asignatura y tipo de evaluación
- ✅ Calificaciones de 0 a 10
- ✅ Descripción opcional de cada nota
- ✅ Fecha de la evaluación
- ✅ Eliminación de notas

### Asignaturas Incluidas
1. Fundamentos de Programación
2. Tecnología y Estructura de Computadores
3. Tecnologías de la Información
4. Matemáticas

### Tipos de Evaluación
- **Actividades de Aprendizaje** (20%)
- **Evaluación Continua** (30%)
- **Controles** (20%)
- **Examen Final** (30%)

### Visualizaciones
- 📊 **Gráfico de Barras**: Promedio por asignatura
- 📈 **Gráfico de Línea**: Rendimiento por tipo de evaluación
- 🥧 **Gráfico Circular**: Distribución de evaluaciones
- 📉 **Evolución Temporal**: Progreso de notas en el tiempo
- 🎯 **Promedio General**: Cálculo ponderado automático

### Almacenamiento
- 💾 Persistencia local usando `localStorage`
- 🔄 Las notas se guardan automáticamente
- 📱 Datos disponibles incluso al cerrar el navegador

## 🎨 Interfaz

La aplicación cuenta con:
- 🎨 Diseño moderno con degradados
- 📱 Responsive (funciona en móvil, tablet y escritorio)
- 🌈 Código de colores para notas (verde ≥ 5, rojo < 5)
- ⚡ Interfaz rápida y fluida
- 🎯 Navegación entre vista de lista y gráficos

## 💻 Uso

1. **Agregar una nota:**
   - Selecciona la asignatura
   - Elige el tipo de evaluación
   - Introduce la calificación (0-10)
   - Añade una descripción (opcional)
   - Selecciona la fecha
   - Click en "Agregar Nota"

2. **Ver gráficos:**
   - Click en el botón "Gráficos"
   - Explora los diferentes tipos de visualización

3. **Eliminar nota:**
   - Click en el icono de papelera junto a la nota

## 🔧 Comandos

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 📦 Dependencias Principales

- **React 18** - Framework UI
- **Vite** - Build tool y dev server
- **Recharts** - Librería de gráficos
- **Lucide React** - Iconos modernos
- **Tailwind CSS** - Framework CSS
- **LocalStorage API** - Persistencia de datos

## 🎯 Cálculo de Promedios

El promedio de cada asignatura se calcula ponderando cada tipo de evaluación:
```
Promedio = (Aprendizaje × 0.2) + (Continua × 0.3) + (Controles × 0.2) + (Examen × 0.3)
```

El promedio general es la media de los promedios de todas las asignaturas con notas.

## 🔐 Privacidad

- Todos los datos se almacenan localmente en tu navegador
- No se envía información a servidores externos
- Tus notas son completamente privadas

## 🐛 Solución de Problemas

Si encuentras errores:

1. **Los estilos no se cargan:**
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

2. **Error con recharts:**
   ```bash
   npm install recharts
   ```

3. **Limpiar y reinstalar:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## 📱 Compatibilidad

- ✅ Chrome/Edge (Recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Móviles iOS/Android

## 🚀 Próximas Mejoras (Sugerencias)

- [ ] Exportar datos a PDF/Excel
- [ ] Importar notas desde archivo
- [ ] Múltiples periodos académicos
- [ ] Objetivos de nota por asignatura
- [ ] Modo oscuro
- [ ] Notificaciones de bajada de promedio

---

¡Disfruta gestionando tus notas universitarias! 📚✨
