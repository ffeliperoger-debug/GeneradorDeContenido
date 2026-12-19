# GeneradorDeContenido

Primera etapa de una plataforma para que las pymes chilenas planifiquen y aprueben contenido para redes sociales sin necesitar conocimientos de marketing.

## Qué incluye esta etapa

- Panel principal adaptable a computador y teléfono.
- Identidad mediante inicio de sesión de ChatGPT en el entorno publicado.
- Roles base: administrador general, dueño y colaborador.
- Navegación y estados de demostración claramente identificados.
- Esquema inicial de datos con separación por empresa.
- Datos realistas de demostración para la pastelería “Dulce Momento”.
- Manejo visual de acciones y funciones que llegarán en etapas posteriores.

## Arquitectura

La interfaz y el servidor viven en una sola aplicación TypeScript. Los datos estructurados se guardan en una base relacional D1. Cada registro operativo incluye el identificador de la empresa para impedir cruces de información. Las futuras integraciones se mantendrán separadas mediante adaptadores: inteligencia artificial, almacenamiento, redes sociales, pagos, video y notificaciones.

La autenticación identifica al usuario en el servidor. La autorización se aplica por membresía y rol, nunca solamente ocultando botones. Los archivos multimedia se incorporarán con almacenamiento de objetos en la etapa 3.

## Estructura principal

- `app/`: interfaz, navegación y acceso del usuario.
- `db/`: esquema relacional.
- `drizzle/`: migraciones versionadas.
- `tests/`: verificaciones básicas.
- `.openai/hosting.json`: recursos administrados de publicación.

## Inicio local

1. Instala Node.js 22 o superior.
2. Copia `.env.example` a `.env.local`.
3. Ejecuta `npm install`.
4. Ejecuta `npm run dev`.
5. Abre la dirección local indicada.

## Verificación

- `npm run lint`
- `npm run build`
- `npm test`
- `npm run db:generate`

## Variables de entorno

Consulta `.env.example`. Las claves privadas se usan exclusivamente en el servidor y nunca deben subirse al repositorio.

## Riesgos y dependencias externas

- La publicación real depende de la aprobación de Meta y de sus permisos empresariales.
- El procesamiento de reels necesitará un servicio separado con FFmpeg/Remotion.
- Los costos de inteligencia artificial deben medirse y limitarse antes de habilitar generación masiva.
- El proveedor de pagos chileno se elegirá al implementar la etapa 8 sin acoplarlo al resto del producto.
- La privacidad de imágenes, consentimientos y eliminación de datos requiere revisión legal antes del lanzamiento comercial.

## Próxima etapa

Etapa 2: asistente de registro de la pyme, creación del perfil de marca con IA, y flujo de aprobación y edición.
