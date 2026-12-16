# Tema profesional

`tema.css` y `tema.js` dan a las dos guías la barra superior (marca, secciones, buscador y avance), la tipografía IBM Plex y el verde #0d5c45. En celular las secciones pasan a una barra inferior.

Para volver a aplicarlo después de editar el tema:

```
python3 tema/aplicar.py hal/index.html "HAL S3201" "Paciente adulto · guía de estudio" hal-vistos
python3 tema/aplicar.py victoria/index.html "Victoria S2200" "Paciente obstétrica · guía de estudio" vic-vistos
```

El script reemplaza los bloques `id="tema-pro"` si ya existen. Después sube la versión `V` en `hal/sw.js` y `victoria/sw.js`.
