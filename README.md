# Playwright Testing Skeleton

Esqueleto base para proyectos de testing con Playwright. Incluye configuraciones para desarrollo local y Docker.

## 🚀 Inicio Rápido

### Desarrollo Local
```bash
npm install
npm run test    # Ejecutar tests
npm run ui      # Modo UI interactivo
```

### Desarrollo con Docker
```bash
docker compose up --build # local
docker-compose -f docker-compose.dev.yml up --build
docker-compose -f docker-compose.prod.yml up --build

# Acceder a: http://localhost:9323
```

## 📁 Estructura del Proyecto

```
├── Dockerfile              # Desarrollo local con UI
├── Dockerfile.dev          # Desarrollo en Docker
├── Dockerfile.prod         # Producción optimizada
├── docker-compose.yml      # Configuración local
├── docker-compose.dev.yml  # Desarrollo Docker (solo UI)
├── docker-compose.prod.yml # Producción
├── playwright.config.ts    # Configuración Playwright
├── tsconfig.json          # Configuración TypeScript
└── tests/                 # Tests de ejemplo
    └── example.spec.ts
```

## �️ Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run test` | Tests headless |
| `npm run ui` | UI mode local |
| `npm run report` | Ver reportes HTML |
| `npm run docker:dev` | UI mode en Docker |
| `npm run docker:prod` | Tests de producción |
| `npm run docker:prod:report` | Servidor de reportes |

## 🐳 Configuraciones Docker

### Desarrollo (`docker-compose.dev.yml`)
- **UI Mode**: Puerto 9323
- **Hot Reload**: ✅
- **Volúmenes sincronizados**: ✅

### Producción (`docker-compose.prod.yml`)
- **Optimizado**: Multi-stage build
- **Seguridad**: Usuario no-root
- **Reportes**: Puerto 9999

## � Comandos Útiles

```bash
# Desarrollo local
npm install
npm run ui

# Desarrollo Docker
npm run docker:dev

# Producción
npm run docker:prod

# Limpiar
docker-compose -f docker-compose.dev.yml down
docker system prune -a
```

## 🔧 Personalización

1. **Editar tests**: Modifica archivos en `./tests/`
2. **Configurar navegadores**: Ajusta `playwright.config.ts`
3. **Variables de entorno**: Actualiza archivos docker-compose
4. **Dependencias**: Añade a `package.json`

## 📊 Outputs

- `test-results/`: Resultados detallados
- `playwright-report/`: Reportes HTML
- Ambos directorios son persistidos en Docker

---

**💡 Tip**: Este es un esqueleto base. Clona y personaliza según tus necesidades de testing.