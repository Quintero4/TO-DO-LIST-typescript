Proyecto: To-Do List Profesional con TypeScript Puro
Este proyecto consiste en una aplicación de gestión de tareas que demuestra el dominio de TypeScript, la manipulación avanzada del DOM y el uso de módulos de JavaScript (ES6).

1. Fundamentos y Entorno de Desarrollo
¿Por qué TypeScript?
A diferencia de JavaScript tradicional, TypeScript nos permite trabajar con tipado estricto. Esto significa que definimos de antemano qué tipo de datos maneja cada variable (números, textos, objetos), lo que evita errores comunes antes de que el código llegue al navegador.

Herramientas utilizadas
Node.js & npm: Para instalar y gestionar el compilador de TypeScript.

TSC (TypeScript Compiler): La herramienta que traduce nuestro código .ts a .js que el navegador entiende.

Servidor Local (XAMPP/Apache): Necesario para servir la web bajo el protocolo http:// y permitir el uso de módulos.

2. Configuración del Proyecto (tsconfig.json)
El archivo tsconfig.json es el cerebro del compilador. Lo configuramos de la siguiente manera para separar el desarrollo de la producción:

rootDir: "./src": Le indica a TypeScript que nuestro código fuente está en la carpeta src.

outDir: "./dist": Indica que el código traducido (JavaScript) debe guardarse en dist.

target: "ES6": Genera código moderno que aprovecha las últimas funciones de los navegadores.

include: ["src/**/*"]: Paso crítico. Esta instrucción limita al compilador a mirar solo nuestra carpeta de proyecto, evitando que intente procesar otros archivos del sistema (lo que causaba los 65 errores iniciales).

3. Arquitectura del Código (TypeScript)
Definición de Datos (Interfaces)
Creamos una interface Todo para asegurar que cada tarea tenga siempre la misma estructura: un identificador único, un texto y un estado de completado.

Lógica Orientada a Objetos (Clases)
En lugar de escribir funciones sueltas, encapsulamos todo en la clase TodoApp.

Constructor: Se encarga de capturar los elementos del HTML (Input, Formulario, Lista) y de "escuchar" los eventos de envío.

Persistencia (LocalStorage): Implementamos métodos para que las tareas se guarden en el navegador. Así, al refrescar la página, el usuario no pierde su información.

Delegación de Eventos: En lugar de asignar un evento a cada botón de borrar, asignamos uno solo a la lista padre (<ul>). Al hacer clic, el código identifica si el objetivo fue el botón de borrar o de completar usando target.classList.

4. Conexión con el HTML y el navegador
El desafío del CORS y type="module"
Al compilar TypeScript con soporte para módulos (usando export), el navegador requiere dos cosas:

Atributo type="module": En la etiqueta <script>, para que sepa que el archivo contiene exportaciones modernas.

Protocolo HTTP: Los navegadores bloquean módulos si se abren directamente desde el disco duro (file://). Por eso, movimos el proyecto a la carpeta htdocs de XAMPP para acceder vía http://localhost.

5. El Flujo de Trabajo (Workflow) que aprendiste
Para poner esto en práctica en futuros proyectos, el orden siempre es:

Codificar: Escribir en src/main.ts.

Compilar: Ejecutar npx tsc en la terminal para generar el dist/main.js.

Servir: Abrir a través de XAMPP o Live Server.

Desplegar: Subir las carpetas dist, css y el index.html a InfinityFree.