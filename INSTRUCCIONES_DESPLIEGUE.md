# Instrucciones para Desplegar en Hostinger

¡Felicidades! Tu sitio web de **Somos Barber** ya está listo para producción. He preparado y empaquetado todo para que el despliegue sea lo más sencillo posible.

## ¿Qué he preparado?
1. **Archivo de Despliegue**: He creado un archivo comprimido llamado `somosbarber_dist.zip` en la raíz del proyecto. Contiene exactamente los archivos listos para producción.
2. **Soporte para Rutas (Single Page Application)**: Creé un archivo `.htaccess` configurado especialmente para servidores Apache (como los de Hostinger) para que las subrutas de React / TanStack Router funcionen correctamente al recargar la página (evita el error 404).

---

## Pasos para desplegar en Hostinger (Panel hPanel)

Sigue estos sencillos pasos para subir tu web en menos de 5 minutos:

### Paso 1: Acceder al Administrador de Archivos
1. Inicia sesión en tu panel de **Hostinger (hPanel)**.
2. Ve a la sección **Sitios Web** y haz clic en **Administrar** al lado del dominio correspondiente.
3. Busca y abre la herramienta **Administrador de Archivos** (File Manager).

### Paso 2: Ir a la carpeta raíz de tu sitio
1. Dentro del Administrador de Archivos, entra a la carpeta **`public_html`**. 
   *Nota: Si ya tienes archivos antiguos allí, te sugerimos hacer una copia de seguridad o eliminarlos para evitar conflictos.*

### Paso 3: Subir el archivo `somosbarber_dist.zip`
1. Haz clic en el botón de **Subir** (ícono de flecha hacia arriba) en la esquina superior derecha.
2. Selecciona **Archivo** y elige el archivo `somosbarber_dist.zip` que está en la carpeta de este proyecto.

### Paso 4: Extraer los archivos
1. Una vez completada la subida, haz clic derecho sobre `somosbarber_dist.zip` en el Administrador de Archivos de Hostinger.
2. Selecciona la opción **Extraer** (o Descomprimir).
3. Hostinger te preguntará la ruta. Escribe **`.`** (un punto) o déjalo vacío para que se extraiga directamente en la carpeta **`public_html`**.
4. ¡Listo! Ya puedes eliminar el archivo `somosbarber_dist.zip` de tu servidor para ahorrar espacio.

---

## Verificación
Una vez extraídos los archivos, asegúrate de que en la carpeta raíz `public_html` se encuentren directamente los siguientes elementos:
* `assets/` (carpeta con imágenes, CSS y JavaScript compilado)
* `.htaccess` (archivo de redirección)
* `favicon.ico`
* `index.html`

¡Eso es todo! Ahora puedes entrar a tu dominio en tu navegador y ver tu flamante sitio web funcionando perfectamente, con soporte para todas las rutas y una carga optimizada ultrarrápida. 🚀
