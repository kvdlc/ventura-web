# Residencial Ventura

Sitio de archivo de **Residencial Ventura**, una lotización de 30 lotes en el Sector San Fernando, parroquia Selva Alegre, cantón Rumiñahui, Sangolquí, Pichincha, Ecuador. El proyecto está **vendido y entregado (100 %)**; la web no vende lotes ni publica disponibilidad. Su objetivo es conservar la memoria del proyecto y captar interés para el próximo lanzamiento de la marca.

- **Eslogan:** “El lugar donde la vida perdura”.
- **Dominio:** `ventura.blis-corp.com`.
- **Estado:** proyecto vendido y entregado · 100 %.
- **Clave catastral:** `080300102000`.

## Stack

- TanStack Start + TanStack Router
- React 19 + TypeScript
- Tailwind CSS v4
- Vite + Nitro
- Vitest
- Photo Sphere Viewer para el recorrido 360
- Playwright para capturas y verificación visual

## Comandos

```bash
npm install
npm run dev       # desarrollo
npm run build     # build de producción + typecheck
npm test          # suite de datos, activos y limpieza
npm start         # servidor de producción (.output)
```

Variables de entorno: ver `.env.example`. En producción se define `VITE_PROYECTO=ventura`, `LEADS_API_URL` y `LEADS_INTERNAL_TOKEN` en Coolify.

## Datos del proyecto

| Dato | Valor |
|---|---|
| Lotes | 30 (01–30) |
| Superficie vendible | 15.190,69 m² |
| Predio | 31.134,43 m² |
| Áreas verdes y comunales | 5.638,95 m² |
| Vías proyectadas | 8.063,64 m² |
| Superficie por lote | 500,00–550,67 m² |
| Promedio | 506,36 m² |
| Precio histórico de lista | USD 85.000 |
| Desarrollador | Blis Corp SAC |
| Constructora | Ibadango & Naranjo Constructores Cía. Ltda. |
| Proyectista | Arq. Sandro Paul Tipan C. |

## Secciones

1. Hero con logo, ubicación, sello de archivo y ficha del proyecto.
2. El proyecto: cifras, cuadro de áreas, servicios y cronología.
3. Plano de lotes con 30 hotspots y superficie exacta.
4. Ficha histórica de los 30 lotes y documentos PDF.
5. Amenidades (7).
6. Galería de 24 piezas con visor y recorrido 360.
7. Video (2 piezas locales).
8. Ubicación con mapa y dirección catastral.
9. Desarrolladores.
10. Contacto para el próximo proyecto + formulario al CRM (`proyecto: "ventura"`).

## Estructura

```
src/
  config/proyectos.ts        # configuración de la instancia
  data/ventura.ts            # lotes, plano, galería, documentos, créditos
  data/site.ts               # contacto y marca
  components/ventura/        # secciones y componentes del proyecto
  routes/                    # home y política de privacidad
public/
  img/ventura/               # 24 imágenes, logos, OG, mapa, iconos
  fonts/                     # Heebo, Open Sans y Montserrat
  360/                       # 2 equirectangulares
  videos/                    # 2 videos
  documentos/                # 4 PDFs
capturas/                    # capturas de verificación (1440, 1024, 390)
scripts/                     # capturas y generación de assets
```

## Notas de archivo

- Las imágenes son **renders del proyecto y registros de obra/dron de 2023**. No hay fotografías reales de la entrega; la web lo declara en la galería, las amenidades, el video y el recorrido 360.
- El plano de lotes es el de **diciembre de 2023**; conserva el marcado original en amarillo. Los 30 lotes figuran vendidos y entregados.
- El precio de **USD 85.000** es una referencia histórica de lista, no una oferta vigente ni un precio por lote.
- La cronología documentada termina en noviembre de 2023; la fecha de entrega no quedó registrada en el archivo.
- No se publican nombres, cédulas ni datos personales de los propietarios originales.

## Despliegue

El proyecto no se despliega desde este repositorio. Para publicarlo:

1. `npm run build` y `npm test` deben pasar.
2. Configurar `VITE_PROYECTO=ventura`, `LEADS_API_URL` y `LEADS_INTERNAL_TOKEN` en Coolify.
3. Apuntar `ventura.blis-corp.com` al contenedor.
4. Verificar canonical, `sitemap.xml`, `robots.txt`, `manifest.webmanifest` y la imagen OG.

## Verificación

La carpeta `capturas/` contiene las pruebas visuales a 1440, 1024 y 390 px, la ficha, el plano, el visor 360, el video, la ubicación, los desarrolladores, el contacto y la política de privacidad. La última corrida no reportó desborde horizontal, imágenes rotas ni errores de consola.
