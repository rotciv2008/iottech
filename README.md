# Sitio Web Estático — IoT Tech (Proyecto 2026-12-10203040)

Sitio web multipágina desarrollado bajo el estándar de producción de sitios estáticos para **IoT Tech** (Bogotá, Colombia — Cobertura Latam).

## 1. Estructura de Archivos

```text
iot-tech-website/
├── index.html          # Página de inicio (Hero full-bleed y pilares de valor)
├── tecnologias.html    # LTE Cat M1, NB-IoT, Plataformas IoT, LPWAN, Sigfox y LoRaWAN
├── soluciones.html     # Sector Logístico y Retail, Sector Corporativo y Colcao
├── compania.html       # Nosotros, Visión y Nuestros Clientes
├── contacto.html     # Canales directos de contacto y mapa de ubicación (Google Maps)
├── robots.txt          # Configuración de rastreo para buscadores
├── sitemap.xml         # Mapa del sitio XML (pendiente de dominio definitivo)
├── README.md           # Documentación de mantenimiento y publicación
├── assets/             # Carpeta para subir imágenes del cliente:
│   ├── favicon.jpg     # (Subir aquí) Ícono del navegador
│   ├── logo.jpg        # (Subir aquí) Logotipo de la marca
│   ├── seccion1foto1.jpg  # (Subir aquí) Fondo completo del Hero en index.html
│   ├── seccion1foto2.jpg  # (Subir aquí) Desarrollamos el poder del IoT
│   ├── seccion1foto3.jpg  # (Subir aquí) ¿Qué Hacemos?
│   ├── seccion1foto4.jpg  # (Subir aquí) Innovación y Tecnología
│   ├── seccion1foto5.jpg  # (Subir aquí) Generación de Valor
│   ├── seccion2foto1.jpg  # (Subir aquí) Cat M1
│   ├── seccion2foto2.jpg  # (Subir aquí) NB-IoT
│   ├── seccion2foto3.jpg  # (Subir aquí) Plataformas IoT
│   ├── seccion2foto4.jpg  # (Subir aquí) Cat M1 Vs NB-IoT
│   ├── seccion2foto5.jpg  # (Subir aquí) LPWAN
│   └── seccion2foto6.jpg  # (Subir aquí) SIGFOX
├── css/
│   └── styles.css      # Tokens de diseño, paleta, tipografía y responsive
└── js/
    ├── config.js       # Configuración centralizada (contacto, mapas y GA4)
    ├── content.js      # Respaldo estructurado de textos del cliente
    └── main.js         # Menú móvil accesible, medición GA4 y manejo de imágenes
```

## 2. Instrucciones para Subir Fotografías (`assets/`)

El código ya está enlazado a la carpeta `assets/` con los nombres exactos acordados. Solo debes copiar los archivos dentro de `assets/` respetando minúsculas y extensiones:

- `assets/favicon.jpg` y `assets/logo.jpg`
- `assets/seccion1foto1.jpg` (recomendado: mínimo 1920 px de ancho, optimizada en peso < 350 KB para carga rápida del Hero full-bleed)
- `assets/seccion1foto2.jpg`, `assets/seccion1foto3.jpg`, `assets/seccion1foto4.jpg`, `assets/seccion1foto5.jpg`
- `assets/seccion2foto1.jpg`, `assets/seccion2foto2.jpg`, `assets/seccion2foto3.jpg`, `assets/seccion2foto4.jpg`, `assets/seccion2foto5.jpg`, `assets/seccion2foto6.jpg`

## 3. Pendientes Externos antes de Publicar

1. **Dominio y Canonical:** Definir el dominio final (ej. `https://iottech.com.co`), actualizar `<link rel="canonical">` en los 5 archivos `.html`, y reemplazar `https://DOMINIO-DEFINITIVO` en `robots.txt` y `sitemap.xml`.
2. **Google Analytics 4 (GA4):** Abrir `js/config.js`, cambiar `enabled: true` y colocar el ID `G-XXXXXXXXXX` entregado por el cliente.
3. **Google Search Console:** Verificar la propiedad en Search Console una vez publicado el sitio y enviar `sitemap.xml`.
4. **Redes Sociales:** No se registraron redes sociales en la ficha; si el cliente desea agregarlas más adelante, incorporarlas en el footer y en `js/config.js`.
