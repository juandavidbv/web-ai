# Auditoría y Sugerencias de Refactorización - AnimeHive 🚀

Este reporte contiene el análisis de tu proyecto y las sugerencias para eliminar redundancias y estructurarlo de manera profesional. 

---

## 📋 Resumen de Hallazgos Críticos

| Categoría | Problema Detectado | Impacto | Estado |
| :--- | :--- | :--- | :--- |
| **Duplicación de Código (JS)** | El script de "Leer más / Leer menos" estaba duplicado hasta **2 veces por archivo** en múltiples páginas. | Alto | **✅ SOLUCIONADO (Opción A)** |
| **Estructura de Flask (CSS)** | Se crearon archivos HTML en `templates/pagina/estilos/` cuyo único propósito es cargar un CSS mediante rutas relativas (`../static/...`). | Alto | *Pendiente (Opción C)* |
| **HTML Inválido** | El menú lateral `menu_ppal.html` incluye etiquetas `<html>`, `<head>` y `<body>`, y luego se inserta dentro de otros archivos que ya tienen su propio body. | Medio | *Pendiente (Opción C)* |
| **Errores de Casing (Linux)** | Mayúsculas y minúsculas inconsistentes entre las rutas de `main.py` y los archivos del disco (ej: `Galeria.html` vs `galeria.html`, `Dead.html` vs `dead.html`). | **Crítico en Servidores** | *Pendiente (Opción B)* |
| **Typos y Sobras de Copy-Paste** | Nombres con errores tipográficos (`naturo.html` en lugar de `naruto.html`) y comentarios de Pokémon dentro del archivo de Dragon Ball. | Bajo | *Pendiente (Opción B)* |
| **Renombrado del Registro** | El archivo `login2.html` y la ruta `/LOGIN2` son en realidad un formulario de registro. | Medio | *Pendiente (Opción D)* |

---

## 🔍 Detalle de las Opciones Pendientes

### 📂 Opción B: Corregir nombres de archivos e inconsistencias (Casing y Errores tipográficos)
* **¿Qué problema hay?** 
  * En `main.py` llamas a archivos con mayúscula como `Galeria.html` o `Dead.html`, pero en tu carpeta física están escritos en minúscula (`galeria.html`, `dead.html`). En Windows funciona, pero si subes la página a internet (servidores Linux) se caerá con errores 404/500 porque Linux sí distingue entre mayúsculas y minúsculas.
  * Tienes un error de dedo en el nombre del archivo `naturo.html` (debería ser `naruto.html`).
* **Plan de Acción:** Corregir el nombre del archivo de Naruto, y unificar en minúsculas todas las rutas de `main.py` y archivos físicos para que tu página sea 100% compatible con cualquier servidor de internet.

---

### 🎨 Opción C: Reestructurar el Menú Principal y los Estilos CSS (HTML Inválido)
* **¿Qué problema hay?**
  * El menú `menu_ppal.html` está guardado en la carpeta `templates/pagina/estilos/` (lo cual es muy confuso porque es un componente de navegación, no una hoja de estilo). Además, el archivo del menú tiene etiquetas completas de página (`<html>`, `<head>`, `<body>`), lo que genera código HTML corrupto y "roto" al incrustarse dentro de tus páginas de anime.
  * Has creado archivos HTML en `estilos/` cuyo único propósito es cargar un archivo CSS usando rutas relativas como `../static/style/...`. Esto es ineficiente y propenso a errores en Flask.
  * Intentas cargar un archivo llamado `style/css.css` en tu `layout.html` que no existe en tu carpeta de estilos (da error 404 en consola).
* **Plan de Acción:** Mover el menú a una carpeta adecuada (como `includes/`), limpiar su código HTML interno para que solo tenga el menú, corregir la ruta rota de `css.css` y cargar los estilos directamente desde Flask usando `url_for` nativo de manera limpia.

---

### 🔑 Opción D: Renombrar y Organizar el Registro de Cuenta
* **¿Qué problema hay?**
  * Tienes los archivos `login.html` y `login2.html`. Al entrar a `login2.html`, se ve claramente que no es un login secundario, sino el formulario para **Registrarse** (crear una cuenta). Llamarle "login2" tanto en el archivo, en la ruta (`/LOGIN2`) y en la función de Python (`Login2()`) es confuso.
* **Plan de Acción:** Renombrar el archivo a `registro.html`, cambiar la ruta en Flask a `/registro` (o `/register`) y actualizar los botones de enlace de tus páginas para que digan "Registrarse" en lugar de apuntar a un "Login2".

---

## 🛠️ ¿Cómo retomar el trabajo mañana?
Cuando vuelvas a encender tu PC y abras esta conversación, solo dime cuál de las opciones pendientes (**Opción B, C o D**) te gustaría realizar, ¡y yo me encargaré de hacer la refactorización de inmediato!
