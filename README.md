# Mis Finanzas

Control personal de ingresos y gastos en soles peruanos. React, TypeScript, Vite y Tailwind CSS. El gráfico circular usa CSS.

## Desarrollo

Con Node.js 26 y npm, ejecuta desde la raíz del proyecto:

```sh
npm ci
npm run dev
```

Usa el enlace que imprime Vite. Para comprobar la versión de producción:

```sh
npm test
npm run lint
npm run build
npm run preview
```

## Cómo funciona

- El formulario acepta montos como 12,50 o 12.50 sin separadores de miles. Los cálculos usan céntimos enteros.
- El saldo disponible siempre incluye todo el historial. El selector ofrece el mes actual y los meses con movimientos. Al filtrar se muestra además el balance del periodo.
- El historial, los ingresos, los gastos y la distribución por categoría siguen el filtro. Al guardar con un filtro activo, se muestra el mes del registro.
- Los datos viven en localStorage. No hay sincronización ni copia de seguridad. Si se borran los datos del sitio, se pierde el historial. La versión local y la publicada tienen almacenamientos separados.

## Guía de lectura

1. src/types/movimiento.ts define el modelo y las categorías.
2. src/components/Formulario.tsx captura y valida los datos.
3. src/App.tsx coordina el estado, la edición, el borrado y el guardado.
4. src/finanzas.ts calcula los totales y agrupa los gastos. tests.mjs muestra ejemplos.
5. src/components/Grafico.tsx convierte cada grupo en una porción del círculo.

## Publicación manual en GitHub Pages

Crea un repositorio público vacío llamado control-de-gastos en GitHub. No agregues README, licencia ni .gitignore desde GitHub. Reemplaza TU_USUARIO antes de ejecutar los comandos desde la carpeta del proyecto.

```sh
git init -b main
git add .
git status
git commit -m "Primera versión de Mis Finanzas"
git remote add origin https://github.com/TU_USUARIO/control-de-gastos.git
git push -u origin main
```

1. En el repositorio abre Settings → Pages. En Build and deployment, elige GitHub Actions como Source.
2. Abre Actions → Publicar en GitHub Pages → Run workflow. Selecciona main y confirma con Run workflow.
3. Espera a que termine y abre el enlace de github-pages. Comprueba que puedas guardar un movimiento y verlo después de recargar.

El flujo de .github/workflows/pages.yml solo se inicia manualmente. Para publicar una actualización, guarda los cambios con git add y git commit, ejecuta git push y vuelve a iniciar el flujo. Vite usa rutas relativas para que el sitio funcione bajo el nombre del repositorio.
