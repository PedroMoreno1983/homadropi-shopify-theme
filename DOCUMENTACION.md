# 📚 Documentación del Tema HomaDropi

## Índice

1. [Instalación](#instalación)
2. [Configuración del Tema](#configuración-del-tema)
3. [Personalización de Secciones](#personalización-de-secciones)
4. [Gestión de Productos](#gestión-de-productos)
5. [Configuración de Envíos](#configuración-de-envíos)
6. [Popup de Guía Gratis](#popup-de-guía-gratis)
7. [Solución de Problemas](#solución-de-problemas)

---

## Instalación

### Método 1: Subir ZIP (Recomendado)

1. Descarga el archivo `homadropi-theme.zip`
2. Ingresa a tu panel de Shopify
3. Ve a **Tienda Online > Temas**
4. Haz clic en **"Agregar tema"**
5. Selecciona **"Subir archivo ZIP"**
6. Selecciona el archivo descargado
7. Espera a que se instale
8. Haz clic en **"Personalizar"**

### Método 2: Shopify CLI (Para desarrolladores)

```bash
# Instalar Shopify CLI
npm install -g @shopify/cli @shopify/theme

# Clonar el tema
git clone https://github.com/tu-usuario/homadropi-shopify-theme.git

# Ingresar al directorio
cd homadropi-shopify-theme

# Iniciar servidor de desarrollo
shopify theme dev --store TU_TIENDA.myshopify.com
```

---

## Configuración del Tema

### Paso 1: Configurar el Header

1. En el editor, haz clic en **"Header"**
2. Sube tu logo en **"Logo"**
3. Ajusta el **"Ancho del Logo"** (recomendado: 180px)
4. Selecciona el **"Menú"** (debes crearlo primero en Navegación)
5. Configura los colores:
   - Color de Fondo: `rgba(255, 255, 255, 0.95)`
   - Color de Links: `#2D3748`
   - Color de Links al Pasar: `#FF6B4A`

### Paso 2: Configurar el Footer

1. Haz clic en **"Footer"**
2. Sube el logo del footer (puede ser el mismo)
3. Escribe el **"Tagline"**
4. Configura las redes sociales:
   - URL de Instagram
   - URL de WhatsApp (formato: `https://wa.me/569XXXXXXXX`)
   - Email
5. Agrega las columnas de menú:
   - Enlaces Rápidos
   - Atención al Cliente
   - Contacto

---

## Personalización de Secciones

### Hero Principal

**Campos editables:**
- **Badge:** Texto pequeño arriba del título (ej: "🔥 Producto Destacado")
- **Título:** Título principal del hero
- **Descripción:** Texto descriptivo
- **Imagen:** Imagen del producto o banner
- **Botón Principal:** Texto y link
- **Botón Secundario:** Texto (abre popup de guía)
- **Badge de Precio:** Precio y descripción
- **Info de Envío:** Ícono y texto

**Características (bloques):**
- Puedes agregar/eliminar características
- Cada una tiene un ícono (emoji o texto) y texto

### Beneficios

**Configuración:**
- Título de la sección
- Subtítulo
- Número de columnas (2-4)
- Colores de fondo, tarjetas, textos

**Tarjetas de beneficios:**
- Tipo de ícono: Emoji o SVG
- Título de la tarjeta
- Descripción

### Producto Destacado

**Importante:** Debes crear el producto primero en **Productos > Agregar producto**

**Campos:**
- **Seleccionar Producto:** Elige el producto de tu catálogo
- **Imagen Personalizada:** Opcional, si quieres otra imagen
- **Marca:** Nombre de la marca (ej: "Vidanova Suples")
- **Precio:** Si no hay producto seleccionado
- **Botones:** Texto de los botones

**Especificaciones (bloques tipo "spec"):**
- Valor (ej: "300g")
- Etiqueta (ej: "Contenido Neto")

**Beneficios (bloques tipo "benefit"):**
- Ícono (emoji)
- Texto del beneficio

### Guía Gratis

**Contenido:**
- Badge (ej: "📚 REGALO ESPECIAL")
- Título
- Descripción
- Imagen de la guía

**Lista de items:**
- Puedes agregar/eliminar items
- Cada item es una línea con ícono ✓

**Botón:**
- Texto del botón
- Al hacer clic abre el popup

### Envío

**Configuración:**
- Título (ej: "Envío Gratis a Todo Chile")
- Descripción
- Ícono principal (SVG o emoji)

**Características:**
- Despacho a todo Chile
- Pago contraentrega
- Embalaje seguro
- Despacho rápido

### Testimonios

**Configuración:**
- Título y subtítulo
- Número de columnas
- Mostrar/ocultar estrellas
- Mostrar/ocultar badge de verificado

**Testimonios (bloques):**
- Número de estrellas (1-5)
- Texto del testimonio
- Nombre del autor

### CTA Final

**Contenido:**
- Título llamativo
- Descripción
- Botón principal (link a producto)
- Botón secundario (abre popup)
- Nota inferior con beneficios

---

## Gestión de Productos

### Crear el Producto Principal

1. Ve a **Productos > Agregar producto**
2. Completa la información:

**Información básica:**
- Título: `Creatina Monohidratada Micronizada PRO`
- Descripción: Copia la descripción de la guía o crea una propia

**Precios:**
- Precio: `19990`
- Precio comparado: (opcional, para mostrar descuento)

**Inventario:**
- SKU: `CREATINA-VIDANOVA-300G`
- Código de barras: (si aplica)
- Cantidad disponible

**Envío:**
- Peso: `0.4` kg
- Tipo de envío: `Envío gratis`

**Variantes:**
- Si tienes diferentes presentaciones, agrégalas aquí

**Imágenes:**
- Sube la imagen del producto
- Recomendado: 1200x1200px, fondo blanco o transparente

### Optimizar para SEO

- **Título de página:** Creatina Vidanova PRO 300g | HomaDropi
- **Meta descripción:** Compra creatina monohidratada micronizada de alta calidad. Envío gratis a todo Chile. Pago contraentrega.
- **URL:** `/products/creatina-vidanova-pro-300g`

---

## Configuración de Envíos

### Configurar Envío Gratis

1. Ve a **Configuración > Envío y entrega**
2. En **"Tarifas de envío"**, haz clic en **"Gestionar"**
3. Crea un perfil de envío:
   - Nombre: `Envío Gratis Chile`
   - Zonas: `Chile`
   - Tarifa: `Gratis`

### Configurar Contraentrega

Shopify no tiene contraentrega nativa. Opciones:

**Opción 1: Webpay Plus (recomendado)**
- Configura Webpay Plus como pasarela de pago
- El cliente paga online

**Opción 2: Transferencia Bancaria**
- Configura pago por transferencia
- El cliente transfiere y luego envías

**Opción 3: App de Contraentrega**
- Instala una app de Shopify que soporte contraentrega
- Ejemplo: "Contraentrega Chile"

---

## Popup de Guía Gratis

### Funcionamiento

El popup captura nombre y email de visitantes interesados en la guía.

### Configurar el Formulario

1. Ve a la sección **"Popup Guía"**
2. Configura los campos:
   - Label del campo Nombre
   - Placeholder del campo Nombre
   - Label del campo Email
   - Placeholder del campo Email
   - Texto del botón

### Conectar con Servicio de Email

**Opción 1: Klaviyo**
```html
<!-- En el action del formulario -->
https://manage.klaviyo.com/subscriptions/subscribe
```

**Opción 2: Mailchimp**
```html
<!-- URL del formulario de Mailchimp -->
https://TU_USUARIO.usX.list-manage.com/subscribe/post
```

**Opción 3: Google Forms**
1. Crea un formulario en Google Forms
2. Obtén la URL de envío
3. Configúrala en el action del formulario

### Descargar la Guía

La guía PDF está incluida en el tema:
- Archivo: `assets/guia-creatina.pdf`

Para enviarla automáticamente:
1. Configura un email automatizado en tu servicio de email
2. El trigger es: "Nuevo suscriptor"
3. El email contiene el link de descarga

---

## Solución de Problemas

### El tema no se instala

**Problema:** Error al subir el ZIP

**Solución:**
1. Verifica que el ZIP no esté corrupto
2. El ZIP debe contener las carpetas directamente (no una carpeta padre)
3. Intenta subirlo nuevamente

### Las imágenes no se ven

**Problema:** Imágenes rotas o no cargan

**Solución:**
1. Sube las imágenes en **Contenido > Archivos**
2. En el editor del tema, selecciona las imágenes subidas
3. Verifica que las URLs sean correctas

### El popup no abre

**Problema:** Click en "Descargar Guía" no hace nada

**Solución:**
1. Abre la consola del navegador (F12 > Console)
2. Busca errores de JavaScript
3. Verifica que el archivo `theme.js` esté cargado
4. Recarga la página (Ctrl+F5)

### El carrito no funciona

**Problema:** No se agregan productos al carrito

**Solución:**
1. Verifica que el producto tenga stock
2. Verifica que el producto esté publicado
3. Limpia el caché del navegador
4. Intenta en modo incógnito

### El menú no aparece

**Problema:** El menú de navegación está vacío

**Solución:**
1. Ve a **Navegación**
2. Crea un menú llamado `main-menu`
3. Agrega los enlaces que necesites
4. En el tema, selecciona este menú en el Header

### Los colores no se aplican

**Problema:** Cambio colores pero no se ven

**Solución:**
1. Guarda los cambios en el editor
2. Recarga la página de vista previa
3. Limpia el caché del navegador
4. Verifica que no haya CSS personalizado que sobrescriba los colores

---

## Recursos Adicionales

### Documentación de Shopify
- [Temas de Shopify](https://help.shopify.com/es/manual/online-store/themes)
- [Personalizar temas](https://help.shopify.com/es/manual/online-store/themes/customizing-themes)
- [Liquid](https://shopify.dev/api/liquid)

### Soporte
- Email: contacto@homadropi.cl
- WhatsApp: +569 XXXX XXXX

---

**Última actualización:** 24 de febrero de 2024
