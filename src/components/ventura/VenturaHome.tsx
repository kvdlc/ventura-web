import { HeroVentura } from '~/components/ventura/HeroVentura'
import { ProyectoVentura } from '~/components/ventura/ProyectoVentura'
import { PlanosVentura } from '~/components/ventura/PlanosVentura'
import { FichaVentura } from '~/components/ventura/FichaVentura'
import { AmenidadesVentura } from '~/components/ventura/AmenidadesVentura'
import { GaleriaVentura } from '~/components/ventura/GaleriaVentura'
import { VideoVentura } from '~/components/ventura/VideoVentura'
import { UbicacionVentura } from '~/components/ventura/UbicacionVentura'
import { DesarrolladoresVentura } from '~/components/ventura/DesarrolladoresVentura'
import { ContactoVentura } from '~/components/ventura/ContactoVentura'

const CINTA = [
  'Proyecto vendido y entregado',
  '30 lotes',
  '15.190,69 m²',
  'Sector San Fernando · Sangolquí',
  '500–550,67 m² por lote',
  'Archivo del proyecto',
]

function CintaArchivo() {
  return (
    <div className="overflow-hidden border-y border-ventura-noche/15 bg-ventura-oro py-2.5">
      <div className="flex w-max animate-marquesina items-center">
        {[0, 1].map((copia) => (
          <div
            key={copia}
            aria-hidden={copia === 1}
            className="flex shrink-0 items-center gap-5 pr-5 font-label text-[10px] font-extrabold uppercase tracking-[0.2em] text-ventura-noche"
          >
            {CINTA.map((texto) => (
              <span key={`${copia}-${texto}`} className="flex items-center gap-5">
                {texto}
                <span aria-hidden="true" className="text-ventura-noche/40">
                  ◆
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * Landing de archivo de Residencial Ventura.
 *
 * Orden editorial: presentación → proyecto → plano → ficha histórica →
 * amenidades → galería con 360 → video → ubicación → desarrolladores →
 * contacto para el próximo proyecto.
 */
export function VenturaHome() {
  return (
    <main className="overflow-x-hidden bg-ventura-papel">
      <HeroVentura />
      <CintaArchivo />
      <ProyectoVentura />
      <PlanosVentura />
      <FichaVentura />
      <AmenidadesVentura />
      <GaleriaVentura />
      <VideoVentura />
      <UbicacionVentura />
      <DesarrolladoresVentura />
      <ContactoVentura />
    </main>
  )
}
