# 🏋️ HomaDropi - Tema Shopify

Tema personalizado para tienda de suplementos deportivos HomaDropi. Diseñado específicamente para vender creatina con envío contraentrega a todo Chile.

![HomaDropi Logo](assets/logo-homadropi.png)

## ✨ Características

- ✅ **100% Editable** desde el editor de Shopify
- ✅ **Diseño Responsive** - Se ve perfecto en móvil y desktop
- ✅ **Landing Page** optimizada para conversión
- ✅ **Página de Producto** completa con tabs
- ✅ **Popup de Guía Gratis** para capturar emails
- ✅ **Envío Gratis** destacado en toda la tienda
- ✅ **Contraentrega** - Pago al recibir

## 📦 Instalación

### Opción 1: Subir ZIP a Shopify

1. Descarga el tema como ZIP
2. Ve a tu **Panel de Admin de Shopify**
3. **Tienda Online > Temas**
4. **"Agregar tema" > Subir archivo ZIP**
5. Selecciona el archivo ZIP descargado

### Opción 2: GitHub + Shopify

1. Crea un repositorio en GitHub
2. Sube estos archivos al repositorio
3. En Shopify, ve a **Tienda Online > Temas**
4. **"Agregar tema" > Conectar desde GitHub**
5. Selecciona tu repositorio

## 🎨 Configuración Inicial

### 1. Subir Logo

1. Ve a **Contenido > Archivos**
2. Sube tu logo de HomaDropi
3. En el editor del tema, selecciona el logo en el Header

### 2. Crear Producto

1. Ve a **Productos > Agregar producto**
2. **Título:** Creatina Vidanova PRO 300g
3. **Precio:** $19.990
4. **Descripción:** Agrega la descripción del producto
5. Sube las imágenes del producto

### 3. Crear Menús

Ve a **Navegación** y crea:

**Menú Principal:**
- Inicio → /
- Productos → /collections/all
- Nosotros → /pages/nosotros
- Contacto → /pages/contacto

**Footer - Enlaces Rápidos:**
- Inicio → /
- Productos → /collections/all
- Nosotros → /pages/nosotros
- Contacto → /pages/contacto

**Footer - Atención al Cliente:**
- Envíos → /pages/envios
- Preguntas Frecuentes → /pages/faq
- Términos → /pages/terminos

### 4. Configurar Redes Sociales

En el Footer, configura:
- **Instagram:** https://instagram.com/homadropi
- **WhatsApp:** https://wa.me/569XXXXXXXX
- **Email:** contacto@homadropi.cl

## 🖼️ Estructura del Tema

```
homadropi-shopify-theme/
├── 📁 assets/
│   ├── theme.css          # Estilos principales
│   ├── theme.js           # JavaScript funcional
│   ├── custom.css         # CSS personalizable
│   ├── creatina-producto.png
│   ├── logo-homadropi.png
│   └── guia-creatina.pdf  # Guía gratuita
│
├── 📁 sections/           # Secciones editables
│   ├── hero.liquid        # Hero principal
│   ├── benefits.liquid    # Sección de beneficios
│   ├── featured-product.liquid
│   ├── guia-section.liquid
│   ├── shipping-section.liquid
│   ├── testimonials.liquid
│   ├── cta-section.liquid
│   ├── header.liquid
│   ├── footer.liquid
│   └── popup-guia.liquid
│
├── 📁 templates/
│   ├── index.json         # Configuración de la home
│   └── product.liquid     # Página de producto
│
├── 📁 layout/
│   └── theme.liquid       # Plantilla base
│
├── 📁 config/
│   └── settings_schema.json
│
└── 📁 locales/
    └── es.json            # Traducciones
```

## 🎨 Personalización

### Cambiar Colores

Cada sección tiene sus propios controles de color en el editor:

- **Color Primario:** #FF6B4A (Naranja)
- **Color Secundario:** #4ECDC4 (Turquesa)
- **Color Oscuro:** #2D3748
- **Color Claro:** #F7FAFC

### Editar Secciones

1. Ve a **Tienda Online > Temas**
2. Haz clic en **"Personalizar"**
3. En el panel izquierdo verás todas las secciones
4. Haz clic en cada sección para editar:
   - Cambiar textos
   - Subir imágenes
   - Elegir colores
   - Agregar/eliminar bloques

## 📱 Secciones Disponibles

| Sección | Descripción |
|---------|-------------|
| **Hero** | Banner principal con título, descripción, imagen y botones |
| **Beneficios** | 4 tarjetas con íconos y beneficios de comprar |
| **Producto Destacado** | Muestra el producto principal con specs |
| **Guía Gratis** | Sección para promocionar la guía descargable |
| **Envío** | Destaca el envío gratis a todo Chile |
| **Testimonios** | Opiniones de clientes |
| **CTA Final** | Llamado a la acción final |

## 🛒 Funcionalidades

### Popup de Guía Gratis

El popup se abre al hacer clic en "Descargar Guía Gratis". Captura:
- Nombre
- Email

**Para configurar el envío de emails:**
1. El formulario usa el atributo `action` configurable
2. Puedes conectarlo a Klaviyo, Mailchimp o tu servicio de email
3. Edita la sección "Popup Guía" en el tema

### Carrito

- Funcionalidad AJAX (sin recargar página)
- Contador de items en el header
- Icono de carrito con animación

### Página de Producto

- Galería de imágenes con thumbnails
- Tabs: Descripción, Beneficios, Modo de Uso, Envío
- Selector de cantidad
- Botón de agregar al carrito
- Precio destacado

## 📝 Páginas Recomendadas

Crea estas páginas en **Contenido > Páginas**:

1. **Nosotros** (`/pages/nosotros`)
2. **Contacto** (`/pages/contacto`)
3. **Envíos** (`/pages/envios`)
4. **Preguntas Frecuentes** (`/pages/faq`)
5. **Términos y Condiciones** (`/pages/terminos`)

## 🐛 Solución de Problemas

### El tema no se ve bien en móvil
- Asegúrate de que las imágenes tengan buena resolución
- Revisa que los textos no sean muy largos

### El popup no funciona
- Verifica que el archivo `theme.js` esté cargado
- Revisa la consola del navegador (F12)

### Las imágenes no se ven
- Sube las imágenes en **Contenido > Archivos**
- Usa formatos: JPG, PNG o WebP
- Tamaño recomendado: 1200x1200px para productos

## 🤝 Soporte

Para soporte o preguntas:
- Email: contacto@homadropi.cl
- WhatsApp: +569 XXXX XXXX
- Instagram: @homadropi

## 📄 Licencia

Este tema es propiedad de HomaDropi. Uso exclusivo para la tienda autorizada.

---

**Hecho con ❤️ para HomaDropi**
