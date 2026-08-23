# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.


# 🚀 Instalación y ejecución

## 1. Clonar el repositorio

```bash
git clone https://github.com/franciscogabrielrodriguez7-tech/frontend_react_SGA.git
```

## 2. Entrar al proyecto

```bash
cd frontend_react_SGA
```

## 3. Instalar las dependencias

```bash
npm install
```

## 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

## 5. Abrir el proyecto

Cuando Vite muestre una dirección similar a:

```text
➜ Local: http://localhost:5173/
```

abre esa dirección en el navegador:

```text
http://localhost:5173/
```

## ⚡ Todo el proceso en un solo comando

```bash
git clone https://github.com/franciscogabrielrodriguez7-tech/frontend_react_SGA.git && cd frontend_react_SGA && npm install && npm run dev
```

> Para detener el servidor de desarrollo, presiona `Ctrl + C` en la terminal.