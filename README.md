# Virgen Dolorosa — Angular

Esta es la única versión del frontend. Las páginas HTML alternativas de la raíz se retiraron. La entrada es src/main.ts; src/index.html y las plantillas de src/app son necesarias.

## Desarrollo

- Instalar: npm.cmd ci
- Iniciar: nnpm.cmd start -- --host 127.0.0.1 --port 4200
- Compilar: npm.cmd run build
- Salida pública: dist/virgen-dolorosa-web/browser

## Publicación en cPanel

1. Respaldar previamente los archivos del sitio en el hosting, incluido su .htaccess.
2. Subir **el contenido** de la carpeta browser a la raíz del dominio/subdominio. Incluir .htaccess (activar archivos ocultos en cPanel). No subir la carpeta browser como subcarpeta.
3. No subir src, node_modules, .angular, documentación, scripts, respaldos, configuraciones PHP ni credenciales.
4. Conservar /api y las configuraciones propias del hosting. Integrar con cuidado cualquier regla previa de HTTPS u otra regla específica de cPanel.
5. Retirar del hosting los HTML antiguos de esta web y sus recursos obsoletos únicamente después de respaldarlos e identificar que pertenecen al despliegue anterior. No vaciar public_html ni borrar archivos ajenos a este sitio.
6. Probar /inicio, /historia, /galeria, /videos y /contacto con recarga directa; probar las direcciones antiguas .html y reproducción/avance de videos.
7. Si hay errores, restaurar la copia completa del despliegue anterior, incluido su .htaccess.

Requisitos: Apache con mod_rewrite, mod_mime y permisos AllowOverride para las directivas de .htaccess. Las rutas de recursos y base href presuponen la raíz del dominio. No se necesita Node en el hosting. No subir en una subcarpeta sin adaptar las rutas.

## Estado funcional

El formulario de contacto envia los datos y adjuntos al endpoint PHP del backend. El correo se remite a la cuenta institucional cuando PHP `mail()` esta disponible y correctamente configurado en cPanel. Las demas secciones mantienen su contenido local.
Los archivos originales de fotos y videos siguen fuera del frontend. ASSET-SOURCES.md conserva la trazabilidad histórica, incluidas referencias documentales a recursos retirados que ya no se distribuyen.


## Formulario de contacto en local

Inicia primero la API PHP desde el backend: php -S 127.0.0.1:8080 -t public public/router.php. Luego ejecuta
npm.cmd start; el frontend ya tiene un proxy local para /api. Para enviar correo desde local, PHP debe tener un transporte de correo configurado. En cPanel se usa mail() y la cuenta institucional.
