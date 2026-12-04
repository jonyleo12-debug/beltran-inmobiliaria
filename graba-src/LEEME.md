# graba.html en React

Código de la página "Graba tu propiedad" (React + TypeScript + Tailwind).

- `src/App.tsx`: los componentes de la página.
- `site.css`: los estilos del sitio (los mismos de antes).
- `head.src.html`: el `<head>` de la página.

Para regenerar `graba.html`:

```
pnpm install
bash <skill>/scripts/bundle-artifact.sh
python3 armar.py ../graba.html
```

Los modelos y sus videos siguen en `config.js` (`equipoGrabacion`).
