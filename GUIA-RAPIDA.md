# 🚀 Guía Rápida - Subir a GitHub

## Opción 1: Subir ZIP a GitHub (Más fácil)

### Paso 1: Crear Repositorio en GitHub

1. Ve a [github.com](https://github.com)
2. Inicia sesión en tu cuenta
3. Haz clic en el botón **"+"** (arriba a la derecha)
4. Selecciona **"New repository"**
5. Completa:
   - **Repository name:** `homadropi-shopify-theme`
   - **Description:** Tema Shopify para HomaDropi - Tienda de suplementos
   - **Public** (o Private si prefieres)
   - ✅ **Add a README file** (opcional)
6. Haz clic en **"Create repository"**

### Paso 2: Subir los Archivos

1. En tu nuevo repositorio, haz clic en **"Add file"**
2. Selecciona **"Upload files"**
3. Arrastra todos los archivos del tema (descomprime el ZIP primero)
4. O haz clic en **"choose your files"** y selecciona todos
5. En **"Commit changes"** escribe:
   - Commit message: `Initial commit - Tema HomaDropi v1.0`
6. Haz clic en **"Commit changes"**

---

## Opción 2: Usar Git (Para desarrolladores)

### Paso 1: Instalar Git

```bash
# macOS
brew install git

# Windows
descarga desde https://git-scm.com/download/win

# Linux
sudo apt-get install git
```

### Paso 2: Configurar Git

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

### Paso 3: Subir el Tema

```bash
# Descomprimir el ZIP
cd homadropi-shopify-theme

# Inicializar repositorio
git init

# Agregar todos los archivos
git add .

# Crear primer commit
git commit -m "Initial commit - Tema HomaDropi v1.0"

# Conectar con GitHub (reemplaza con tu URL)
git remote add origin https://github.com/TU-USUARIO/homadropi-shopify-theme.git

# Subir archivos
git push -u origin main
```

---

## Conectar con Shopify

### Opción A: GitHub Integration (Recomendado)

1. En tu panel de Shopify, ve a **Tienda Online > Temas**
2. Haz clic en **"Agregar tema"**
3. Selecciona **"Conectar desde GitHub"**
4. Autoriza a Shopify a acceder a tu GitHub
5. Selecciona el repositorio `homadropi-shopify-theme`
6. Haz clic en **"Conectar"**

**Ventajas:**
- ✅ Cambios automáticos cuando haces push
- ✅ Control de versiones
- ✅ Trabajo en equipo
- ✅ Rollback fácil

### Opción B: Descargar ZIP desde GitHub

1. En tu repositorio de GitHub, haz clic en **"Code"**
2. Selecciona **"Download ZIP"**
3. Ve a **Shopify > Tienda Online > Temas**
4. **"Agregar tema" > "Subir archivo ZIP"**
5. Selecciona el ZIP descargado

---

## Estructura del Repositorio

```
homadropi-shopify-theme/
├── 📄 README.md              # Documentación principal
├── 📄 DOCUMENTACION.md       # Guía completa
├── 📄 CHANGELOG.md           # Historial de cambios
├── 📄 LICENSE                # Licencia MIT
├── 📄 .gitignore             # Archivos ignorados
├── 📄 shopify.theme.toml     # Configuración CLI
│
├── 📁 assets/                # CSS, JS, imágenes
├── 📁 config/                # Configuración del tema
├── 📁 layout/                # Plantillas base
├── 📁 locales/               # Traducciones
├── 📁 sections/              # Secciones editables
└── 📁 templates/             # Plantillas de páginas
```

---

## Actualizar el Tema

### Desde GitHub a Shopify

Cuando hagas cambios en GitHub:

1. Ve a **Shopify > Tienda Online > Temas**
2. Encuentra tu tema conectado a GitHub
3. Haz clic en **"Actualizar"** si hay cambios

### Desde Shopify a GitHub

Si editas en el editor de Shopify:

1. Ve a **Acciones > Editar código**
2. Haz tus cambios
3. Descarga el tema como ZIP
4. Sube los cambios a GitHub

---

## Comandos Útiles de Git

```bash
# Ver estado de cambios
git status

# Ver historial de commits
git log --oneline

# Crear nueva rama
git checkout -b nueva-funcionalidad

# Cambiar de rama
git checkout main

# Actualizar desde GitHub
git pull origin main

# Subir cambios
git add .
git commit -m "Descripción del cambio"
git push origin main
```

---

## Soporte

¿Problemas para subir a GitHub?

📧 Email: contacto@homadropi.cl  
📱 WhatsApp: +569 XXXX XXXX
