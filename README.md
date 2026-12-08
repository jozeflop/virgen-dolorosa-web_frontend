# Virgen Dolorosa — Angular

Esta es la única versión del frontend. Las páginas HTML alternativas de la raíz se retiraron. La entrada es src/main.ts; src/index.html y las plantillas de src/app son necesarias.

## Desarrollo

- Instalar: npm.cmd ci
- Iniciar: npm.cmd start -- --host 127.0.0.1 --port 4200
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

El contenido es local. La API PHP/MySQL del proyecto backend está conservada, pero todavía no es consumida por Angular. El formulario de contacto valida localmente y **no envía datos ni adjuntos**. La interfaz informa que es una demostración. Esta limpieza no implementa integración con correo ni base de datos.

Los archivos originales de fotos y videos siguen fuera del frontend. ASSET-SOURCES.md conserva la trazabilidad histórica, incluidas referencias documentales a recursos retirados que ya no se distribuyen.
