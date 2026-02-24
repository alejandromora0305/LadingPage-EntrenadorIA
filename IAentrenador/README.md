Landing page para promocionar TrainAI, una aplicación de entrenamiento personal con IA. Proyecto desarrollado como prueba técnica para McCann Health 

Criterios:

-✅ Hero section con título, subtítulo y CTA
-✅ 3 beneficios con iconos SVG y efecto glassmorphism
-✅ Como funciona con 3 pasos
-✅ Form
-✅ Footer con enlaces (no llevan a ningun lado)
-✅ Diseno Responsive (mobile, tablet, desktop)

Codigo 

-HTML Semantico(`<main>`, `<section>`, `<article>`, `<footer>`)
CSS con:
  - Variables CSS personalizadas
  - Flexbox y Grid
  - Efecto glassmorphism (backdrop-filter)
  - Media queries para responsive
  - Animaciones CSS
JS con:
  - Validación de campos en tiempo real
  - Prevención de emails duplicados con localStorage
  - Validación de números en nombre
  - Mensajes de error personalizados para nombre y email
  - Contador de caracteres en nombre 

Validaciones del form

Nombre= Obligatorio, Sin números permitidos, Máximo 50 caracteres, Contador visual 
Email = Obligatorio Formato válido (con @ y .) No duplicado en localStorage |
Deporte= Obligatorio

Estructura
IAENTRENADOR
├── 📄 index.html
├── 📁 css/
│ └── 📄 styles.css
├── 📁 js/
│ └── 📄 main.js
├── 📁 assets/
│ 
└── 📄 README.md