# SireUI — Estado actual y próximos pasos

Última actualización: 2026-12-02

## Estado actual

- **Paquete (`@sireui/ui`)**: v0.1.0, aún no publicado en npm.
- **Documentación (`apps/docs`)**: 52 componentes documentados, 53 ejemplos, `manifest.json` sincronizado con `apps/docs/public/agent`.
- **Tests y calidad**:
  - `typecheck` y `lint` pasan.
  - 54/54 tests unitarios con `vitest-axe` (incluido `Combobox`).
  - `verify:dist` y `test:consumer` pasan en CI (Ubuntu + Bun).
- **Correcciones aplicadas**:
  - `LICENSE` (MIT) añadida en la raíz.
  - Referencias a `ui-lib` actualizadas a `SireUI` / `@sireui/ui` en `README.md`, `AGENT_GUIDE.md`, `ARCHITECTURE.md`, `apps/docs/src/app/layout.tsx`, `foundations/page.tsx` y páginas de componentes.
  - `AGENT_GUIDE.md` corregido: `@sireui/ui` no exporta un set de iconos propio; el consumidor pasa sus propios iconos en `startIcon`/`endIcon`.
  - `CodeBlock` ahora muestra un aviso en docs indicando que `shiki` (`^4.5.0`) es `peerDependency` opcional para resaltado de sintaxis.
  - Script raíz `"build"` actualizado para compilar `@sireui/ui` antes de `@sireui/docs` (necesario para Vercel y clones limpios).

---

## Próximos pasos para lanzar

### 1. Desplegar docs en Vercel
1. Conectar el repo `jaalzu/sireui` en Vercel.
2. Configurar **Build Command**: `bun run build` (compila `@sireui/ui` y luego `@sireui/docs`).
3. Verificar el preview/producción en navegador (rutas de componentes, temas light/dark y `/agent/manifest.json`).

### 2. Publicar `@sireui/ui` en npm (0.1.0 beta)
1. Verificar que el scope `@sireui` esté disponible / creado en npm.
2. Configurar `NPM_TOKEN` en GitHub Secrets (si se publica desde CI con Changesets) o iniciar sesión con `npm login`.
3. Ejecutar `bun run --filter @sireui/ui build && bun run verify:dist`.
4. Publicar desde `packages/ui`: `npm publish --access public` (o vía `changeset publish`).

### 3. Post-lanzamiento (P1 / P2)
- **Registry + CLI** (`npx sireui add <componente>`): para quien prefiera copiar código fuente en lugar de instalar el paquete npm.
- **Ejemplos en manifest**: completar `examples` en `agent-meta.json` / TSDoc para los 8 símbolos que hoy están vacíos (`DescriptionList`, `NameValueList`, `Box`, `useControllableState`, `EmptyState`, `Collapsible`, `Combobox`, `CodeBlock`).
- **Matriz de CI**: añadir Windows/macOS y pruebas con `npm`/`pnpm`.
