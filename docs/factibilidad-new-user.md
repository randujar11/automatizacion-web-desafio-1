# Factibilidad: New User

**Aplica parcialmente.** Se pueden automatizar las validaciones del formulario y la creación de usuarios por API. El registro completo por interfaz no, porque depende de Google reCAPTCHA.

Análisis del 24/12/2026 sobre https://demoqa.com/register, a partir de la página, su JavaScript y el Swagger. No se enviaron registros.

## Qué aplica

| Caso | ¿Se automatiza? | Motivo |
| --- | --- | --- |
| Ir de Login a New User y volver | Sí | No tiene dependencias |
| Campos obligatorios | Sí | Se validan antes que reCAPTCHA |
| Crear usuario | Sí, por API | Ya se usa en esta suite para el login |
| Usuario repetido, contraseña débil | Sí, por API | Son reglas del servidor |
| Registro completo por interfaz | No | reCAPTCHA puede rechazar al navegador automatizado |

## Riesgos

- Fallos por reCAPTCHA que no son del producto. No se intenta evadirlo; ese flujo queda como prueba manual.
- Usuarios de prueba acumulados. Se usan nombres únicos y se borran por API.
- El sitio es público y puede cambiar o caerse.

## Dependencias

demoqa.com y su API, Google reCAPTCHA y la política de contraseña (8 caracteres, mayúscula, minúscula, número y símbolo).

## Para automatizarlo completo

Haría falta un ambiente propio con reCAPTCHA desactivado o con las claves de prueba de Google.

## Para revisar con desarrollo

La interfaz exige reCAPTCHA, pero no envía el resultado al servidor. Nombre y apellido son obligatorios y tampoco se envían.
