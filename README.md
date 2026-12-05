
# Ochat Legal

Sitio web institucional de **Yanina Ochat — Estudio Jurídico**, dedicado al asesoramiento jurídico y previsional en Corrientes, Argentina.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=flat-square&logo=cloudflare&logoColor=white)
![Version](https://img.shields.io/badge/Versión-1.0.0-502C39?style=flat-square)

## Sitio web

**[yaninaochat.com.ar](https://yaninaochat.com.ar/)**

## Sobre el proyecto

Ochat Legal surge de la necesidad de construir una presencia digital profesional, accesible y segura para un estudio jurídico real.

El desarrollo prioriza la experiencia de usuario, la accesibilidad para adultos mayores, el rendimiento, la mantenibilidad del código y la protección de la información.

## Funcionalidades

- Diseño responsive adaptado a diferentes dispositivos.
- Presentación de servicios jurídicos.
- Navegación accesible mediante teclado.
- Control personalizable del tamaño del texto.
- Preguntas frecuentes interactivas.
- Integración con WhatsApp Business.
- Integración con Google Maps.
- Política de privacidad independiente.
- Preferencias de movimiento reducido.

## Stack tecnológico

| Tecnología | Propósito |
|---|---|
| React | Desarrollo de interfaces |
| TypeScript | Tipado estático |
| Vite | Entorno de desarrollo y compilación |
| CSS Modules | Estilos encapsulados |
| Lucide React | Iconografía |
| Fontsource | Fuentes tipográficas locales |
| Git y GitHub | Control de versiones |
| Cloudflare Workers | Alojamiento y distribución |

## Identidad visual

El proyecto cuenta con un sistema de diseño propio, basado en una estética institucional, minimalista y elegante.

| Color | Hexadecimal |
|---|---|
| Obsidiana | `#19191D` |
| Borgoña | `#502C39` |
| Vino | `#754653` |
| Champán | `#C6B49A` |
| Marfil | `#F3EEE7` |
| Blanco | `#FFFFFF` |

**Tipografías:** Cormorant Garamond e Inter.

## Arquitectura

El proyecto utiliza una arquitectura modular basada en componentes reutilizables, separación de responsabilidades y centralización de datos.

- Componentes de interfaz y layout.
- Funcionalidades organizadas por sección.
- Hooks personalizados.
- Datos profesionales y de contacto centralizados.
- Estilos globales y variables de diseño.
- Entradas HTML independientes para inicio y privacidad.

## Rendimiento y calidad

Resultados de Lighthouse obtenidos en producción:

| Auditoría | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---:|---:|---:|---:|
| Inicio — Mobile | 94 | 100 | 100 | 100 |
| Inicio — Desktop | 99 | 100 | 100 | 100 |
| Privacidad — Mobile | 92 | 100 | 100 | 100 |
| Privacidad — Desktop | 100 | 100 | 100 | 100 |

**Promedio general: 99,06/100.**

Durante el desarrollo se implementaron:

- Optimización y conversión de imágenes a WebP.
- Imágenes responsive mediante `srcSet`.
- Precarga de recursos críticos.
- Optimización de fuentes tipográficas.
- Carga diferida de recursos secundarios.
- Reducción del tamaño de los archivos compilados.

Los resultados corresponden a pruebas de laboratorio y pueden variar según las condiciones de ejecución.

## Seguridad

- HTTPS y redirección obligatoria.
- HSTS.
- TLS 1.2 como versión mínima.
- Content Security Policy (CSP).
- X-Content-Type-Options.
- X-Frame-Options.
- Referrer-Policy.
- Permissions-Policy.
- Auditoría de dependencias.

## SEO

- Metadatos personalizados.
- URLs canónicas.
- Open Graph y Twitter Cards.
- Datos estructurados JSON-LD.
- Sitemap XML.
- Robots.txt.
- Google Search Console.

## Instalación local

Clonar el repositorio:

```bash
git clone https://github.com/meliochat/yanina-ochat-web.git
cd ochat-legal
```

Instalar las dependencias:

```bash
npm ci
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Iniciar el entorno de desarrollo |
| `npm run build` | Generar la compilación de producción |
| `npm run preview` | Visualizar la compilación localmente |
| `npm run lint` | Analizar la calidad del código |

## Despliegue

El sitio utiliza Cloudflare Workers como plataforma de alojamiento, con despliegue continuo integrado con GitHub.

Las actualizaciones de la rama principal generan automáticamente una nueva compilación y un despliegue en producción.

## Estado del proyecto

Versión 1.0.0 — Sitio publicado y en mantenimiento.

Lanzamiento: diciembre de 2026.

## Autora

Desarrollado por **Meli Ochat**.

Estudiante de Licenciatura en Sistemas de Información.

[GitHub](https://github.com/meliochat)

## Derechos de uso

El código fuente se publica con fines de documentación y portfolio profesional.

La identidad visual, las fotografías y el contenido institucional pertenecen a sus respectivos titulares. Su publicación en este repositorio no implica autorización para su reutilización comercial.
