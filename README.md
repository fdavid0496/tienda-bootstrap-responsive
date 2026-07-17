# Portal de Comercio Electrónico Responsivo

Este proyecto consiste en el desarrollo de una interfaz de comercio electrónico responsiva e interactiva. Ha sido diseñado con un enfoque práctico para consolidar metodologías de desarrollo adaptativo (Mobile-First), modularidad en JavaScript vanilla y optimización de componentes en el frontend.

---

## Aspectos Técnicos y Decisiones de Diseño

En el desarrollo de este portal se priorizaron la eficiencia del código, la consistencia visual y la experiencia de navegación mediante las siguientes implementaciones:

### 1. Maquetación y Adaptabilidad (Bootstrap 5 y CSS3)
*   **Estructura fluida:** Uso del sistema de rejilla y utilidades de espaciado de Bootstrap para asegurar que los elementos se reorganicen de forma lógica en múltiples resoluciones (móviles, tabletas y ordenadores).
*   **Control de carga de assets:** Control de escalado en las imágenes mediante propiedades CSS para evitar desplazamientos bruscos del diseño (Layout Shifts) durante la carga de la página.

### 2. Optimización del DOM y Rendimiento
*   **Ventana modal reutilizable:** Para evitar la duplicación de código en el documento HTML, se implementó una única estructura de ventana modal que se actualiza dinámicamente. El script de JavaScript intercepta los atributos de datos nativos (`data-bs-*`) del producto seleccionado en tiempo de ejecución para poblar los campos correspondientes. Esta decisión reduce el peso total de transferencia de datos y simplifica el mantenimiento del código.

### 3. Validación de Formularios en el Cliente
*   **Interactividad en tiempo real:** Estructuración de un sistema de validación modular en JavaScript vanilla que reacciona ante la pérdida de foco en los campos (evento `blur`), ofreciendo retroalimentación visual al usuario antes de que intente realizar el envío final (`submit`).
*   **Filtros de datos:** Uso de expresiones regulares para validar formatos específicos de correo electrónico y restricciones de longitud de caracteres para mantener la consistencia de los datos ingresados.

### 4. Microinteracciones y Transiciones Estilizadas
*   **Retroalimentación visual sutil:** Aplicación de propiedades CSS como transformaciones (`transform`), transiciones suaves (`transition`) y elevación mediante sombras (`box-shadow`) en las tarjetas del catálogo para enriquecer la experiencia del usuario sin sobrecargar el diseño.
*   **Animación de interfaces:** Creación de una animación de entrada personalizada (`@keyframes`) para la visualización del modal de detalles, suavizando la transición de los elementos flotantes.

---

## Arquitectura y Funcionalidades

El portal está organizado en las siguientes secciones funcionales:

*   **Encabezado y Barra de Navegación:** Barra superior con accesos a redes sociales y menú de opciones colapsable mediante un botón de hamburguesa adaptativo en pantallas móviles.
*   **Sección de Promociones:** Carrusel deslizante de ofertas destacadas configurado con transiciones automáticas.
*   **Catálogo con Barra Lateral:** Menú lateral de categorías con reposicionamiento automático (se ubica arriba del catálogo en pantallas de menor tamaño para priorizar la usabilidad móvil).
*   **Detalle Dinámico de Producto:** Integración de la ventana modal que despliega las especificaciones, imágenes y precios específicos de cada artículo seleccionado.
*   **Formulario de Sugerencias:** Módulo de registro controlado por el script de validación con alertas visuales de éxito que integran la librería Toastify JS.

---

## Tecnologías Utilizadas

*   **HTML5 Semántico:** Estructuración del documento con etiquetas adecuadas para SEO y accesibilidad.
*   **CSS3:** Animaciones personalizadas, transformaciones y transiciones de estado.
*   **JavaScript ES6+:** Manipulación dinámica del DOM, gestión de eventos y validación modular.
*   **Bootstrap 5.3:** Framework para maquetación adaptable y componentes interactivos de interfaz.
*   **Toastify JS:** Librería para la gestión de notificaciones del lado del cliente.

---

## Instalación y Despliegue Local

Para probar el proyecto de forma local, realice los siguientes pasos:

1.  Clone este repositorio:
    ```bash
    git clone https://github.com/tu-usuario/tu-repositorio.git
    ```
2.  Abra el archivo `index.html` en su navegador web. El proyecto se ejecuta en el entorno del cliente y no requiere configuraciones de servidor adicionales.
