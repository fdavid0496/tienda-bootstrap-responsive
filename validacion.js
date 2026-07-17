// Funciones de validación auxiliares (idénticas en comportamiento a tu práctica)

function validarCampoObligatorio(campo, errorElement, mensaje) {
    if (campo.value.trim() === '') {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarLongitud(campo, errorElement, min, max, mensaje) {
    if (campo.value.length < min || campo.value.length > max) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarCorreo(campo, errorElement, mensaje) {
    // Expresión regular para validar el formato de correo de la universidad
    const correoRegex = /^[a-zA-Z0-9._%+-]+@unicauca\.edu\.co$/;
    if (!correoRegex.test(campo.value)) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarRadioGroup(radios, errorElement, mensaje) {
    let seleccionado = false;
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            seleccionado = true;
            break;
        }
    }

    if (!seleccionado) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

// Muestra la notificación de Toastify
function mostrarMensajeExito() {
    Toastify({
        text: "✅ ¡Sugerencia registrada con éxito!",
        duration: 3000,            // Duración: 3 segundos
        gravity: "top",             // Posición: arriba
        position: "right",          // Alineación: derecha
        style: {
            background: "rgba(0, 128, 0, 0.8)",  // Verde con transparencia
            color: "#fff",                      // Texto blanco
            borderRadius: "12px",               // Esquinas redondeadas
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", // Sombra ligera
            padding: "12px 20px"               // Relleno
        },
        stopOnFocus: true, // No desaparecer al pasar el mouse
    }).showToast();
}

// Función principal que valida todo el formulario al hacer clic en Registrar
function validarFormulario() {

    const inputNombreProducto = document.getElementById('nombre-producto');
    const inputCategoria = document.getElementById('categoria-producto');
    const inputPrecio = document.getElementById('precio-estimado');
    const inputCorreoElectronico = document.getElementById('correo-electronico');
    const inputEnvio = document.getElementsByName('envio-especial');
    const inputDescripcion = document.getElementById('descripcion-producto');

    const labelErrorNombre = document.getElementById('errorNombreProducto');
    const labelErrorCategoria = document.getElementById('errorCategoria');
    const labelErrorPrecio = document.getElementById('errorPrecio');
    const labelErrorCorreo = document.getElementById('errorCorreo');
    const labelErrorEnvio = document.getElementById('errorEnvio');
    const labelErrorDescripcion = document.getElementById('errorDescripcion');

    // Ejecución de las validaciones individuales
    const nombreValido = validarLongitud(inputNombreProducto, labelErrorNombre, 3, 50, 'El nombre del producto debe tener entre 3 y 50 caracteres.');
    const categoriaValida = validarCampoObligatorio(inputCategoria, labelErrorCategoria, 'Debe seleccionar una categoría para el producto.');
    const precioValido = validarCampoObligatorio(inputPrecio, labelErrorPrecio, 'Debe ingresar un precio estimado.');
    const correoValido = validarCorreo(inputCorreoElectronico, labelErrorCorreo, 'El correo debe tener el dominio @unicauca.edu.co.');
    const envioValido = validarRadioGroup(inputEnvio, labelErrorEnvio, 'Debe seleccionar si requiere envío especial o no.');
    const descripcionValida = validarLongitud(inputDescripcion, labelErrorDescripcion, 10, 200, 'La descripción debe tener entre 10 y 200 caracteres.');

    // Si todas las validaciones son correctas
    if (nombreValido && categoriaValida && precioValido && correoValido && envioValido && descripcionValida) {
        mostrarMensajeExito(); 
        const formulario = document.getElementById('formularioContacto'); 
        formulario.scrollIntoView({ behavior: "smooth", block: "start" });        
        setTimeout(() => {
            formulario.reset();
        }, 2000);
        return false; // Evita el recargo real de la página
    } else {
        return false; // Bloquea el envío si hay errores
    }
}

// Asigna eventos "blur" para validar al perder el foco de cada campo
function validarCamposAlCambiarFoco() {
    const inputNombreProducto = document.getElementById('nombre-producto');
    const inputCategoria = document.getElementById('categoria-producto');
    const inputPrecio = document.getElementById('precio-estimado');
    const inputCorreoElectronico = document.getElementById('correo-electronico');
    const inputEnvio = document.getElementsByName('envio-especial');
    const inputDescripcion = document.getElementById('descripcion-producto');

    const labelErrorNombre = document.getElementById('errorNombreProducto');
    const labelErrorCategoria = document.getElementById('errorCategoria');
    const labelErrorPrecio = document.getElementById('errorPrecio');
    const labelErrorCorreo = document.getElementById('errorCorreo');
    const labelErrorEnvio = document.getElementById('errorEnvio');
    const labelErrorDescripcion = document.getElementById('errorDescripcion');

    inputNombreProducto.addEventListener('blur', () => validarLongitud(inputNombreProducto, labelErrorNombre, 3, 50, 'El nombre del producto debe tener entre 3 y 50 caracteres.'));
    inputCategoria.addEventListener('blur', () => validarCampoObligatorio(inputCategoria, labelErrorCategoria, 'Debe seleccionar una categoría para el producto.'));
    inputPrecio.addEventListener('blur', () => validarCampoObligatorio(inputPrecio, labelErrorPrecio, 'Debe ingresar un precio estimado.'));
    inputCorreoElectronico.addEventListener('blur', () => validarCorreo(inputCorreoElectronico, labelErrorCorreo, 'El correo debe tener el dominio @unicauca.edu.co.'));
    
    // Validación de los botones radio cuando pierden foco
    Array.from(inputEnvio).forEach(input => {
        input.addEventListener('blur', () => validarRadioGroup(inputEnvio, labelErrorEnvio, 'Debe seleccionar si requiere envío especial o no.'));
    });
    
    inputDescripcion.addEventListener('blur', () => validarLongitud(inputDescripcion, labelErrorDescripcion, 10, 200, 'La descripción debe tener entre 10 y 200 caracteres.'));
}

// Lógica para poblar la ventana modal con los datos del producto clickeado
document.addEventListener('DOMContentLoaded', () => {
    const modalProducto = document.getElementById('modalProducto');
    if (modalProducto) {
        modalProducto.addEventListener('show.bs.modal', (event) => {
            const imagenClickeada = event.relatedTarget; // El elemento de imagen que disparó el modal
            
            // Extraer la información desde los atributos data-bs-* del HTML
            const nombre = imagenClickeada.getAttribute('data-bs-nombre');
            const precio = imagenClickeada.getAttribute('data-bs-precio');
            const rutaImg = imagenClickeada.getAttribute('data-bs-img');
            const descripcion = imagenClickeada.getAttribute('data-bs-desc');

            // Asignar los datos correspondientes a cada elemento del modal
            document.getElementById('modalNombre').textContent = nombre;
            document.getElementById('modalPrecio').textContent = precio;
            document.getElementById('modalImg').src = rutaImg;
            document.getElementById('modalImg').alt = nombre;
            document.getElementById('modalDesc').textContent = descripcion;
        });
    }
});

document.addEventListener('DOMContentLoaded', validarCamposAlCambiarFoco);