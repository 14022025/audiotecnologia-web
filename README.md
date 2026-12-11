# Audio Tecnología · Sitio web

Página web de **Audio Tecnología**, tienda de electrodomésticos y tecnología en Santa Marta.
Sitio estático (HTML, CSS y JavaScript, sin dependencias).

## Ver en local

```bash
python3 -m http.server 5173
```

Luego abrir http://localhost:5173

## Estructura

- `index.html`: la página de inicio
- `css/styles.css`: estilos (colores de la marca en `:root`)
- `js/main.js`: categorías, productos destacados y enlaces de WhatsApp
- `img/`: logo y `img/productos/` con las fotos de producto sin fondo (PNG)

## Pendiente con el cliente

- [ ] Número real de WhatsApp (`WHATSAPP` en `js/main.js`)
- [ ] Dirección, horario y ubicación en el mapa (sección "Visítanos")
- [ ] Logo original en vector (el de `img/logo-mark.svg` es una recreación provisional)
- [ ] Productos, precios y fotos reales (hoy son fotos de stock recortadas y precios de referencia, en `js/main.js`)
- [ ] Confirmar beneficios: envío a domicilio, medios de pago y crédito
