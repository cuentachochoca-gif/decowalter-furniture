# Decowalter | Muebles para tu hogar

Sitio de Decowalter con un catálogo de tocadores, cómodas, roperos, escritorios y zapateras. Los visitantes pueden buscar, filtrar y armar un carrito para pedir por WhatsApp. La web no cobra, no registra pedidos y no sincroniza el inventario de Tiendada.

## Ejecutar en local

Requiere Node.js 24 y pnpm.

```sh
pnpm install
pnpm dev
```

Abre `http://localhost:3000`. El proyecto usa TanStack Start, React, TypeScript y CSS, con Netlify Image CDN en producción.

## Actualizar el catálogo

- Edita productos y precios en `src/data/catalogo.ts`. Usa un precio en soles para cada mueble publicado. El catálogo lo muestra como referencial y el carrito calcula el subtotal sin envío ni descuentos.
- Guarda las imágenes en `public/img/`. La foto de portada es ilustrativa; las imágenes de las categorías se tomaron de la tienda existente.
- Los enlaces de WhatsApp usan el contacto público de Decowalter. El botón del carrito abre un mensaje con los muebles, sus cantidades y una consulta por descuentos. El carrito se vacía al recargar y el cliente debe enviar el mensaje desde WhatsApp.

## Continuar con Claude

Comparte una copia del proyecto, sin credenciales ni variables de entorno, y pega un mensaje como:

> Este es el proyecto existente de Decowalter, mi mueblería en Perú. Continúa sobre estos archivos, conserva el diseño y los enlaces a WhatsApp, y ayúdame a actualizar el catálogo con mis fotos, medidas y precios reales. No inventes datos ni agregues pagos sin que te lo pida.
