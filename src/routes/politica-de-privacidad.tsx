import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, Phone, ShieldCheck } from 'lucide-react'
import { sitio, urlWhatsapp } from '~/data/site'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

export const Route = createFileRoute('/politica-de-privacidad')({
  head: () => ({
    meta: [
      { title: `Política de privacidad · ${sitio.nombre}` },
      {
        name: 'description',
        content: `Cómo trata ${sitio.nombre} los datos personales que recibimos a través del formulario de contacto.`,
      },
      { name: 'robots', content: 'noindex, follow' },
    ],
    links: [{ rel: 'canonical', href: `${sitio.dominio}/politica-de-privacidad` }],
  }),
  component: PoliticaPrivacidad,
})

const SECCIONES: Array<{ titulo: string; parrafos: string[]; lista?: string[] }> = [
  {
    titulo: '1. Responsable del tratamiento',
    parrafos: [
      `El responsable del tratamiento de tus datos personales es el proyecto ${sitio.nombre}, desarrollado por Blis Corp, con predio en el Sector San Fernando, parroquia Selva Alegre, cantón Rumiñahui, Sangolquí, provincia de Pichincha, Ecuador.`,
      `Para cualquier consulta sobre esta política puedes llamar al ${sitio.telefonoMostrar} o al ${sitio.telefonoMostrarAlt}, o escribir por WhatsApp al ${sitio.whatsappMostrar}.`,
    ],
  },
  {
    titulo: '2. Datos que recopilamos',
    parrafos: [
      'Recopilamos únicamente los datos que tú nos entregas de forma voluntaria a través del formulario de contacto:',
    ],
    lista: [
      'Nombre y apellido.',
      'Número de teléfono.',
      'Correo electrónico (opcional).',
      'Mensaje o consulta (opcional).',
      'Autorización de contacto.',
    ],
  },
  {
    titulo: '3. Para qué usamos tus datos',
    parrafos: ['Usamos tus datos exclusivamente para:'],
    lista: [
      'Contactarte y responder tu solicitud de información.',
      'Informarte sobre el próximo proyecto de la marca cuando esté disponible.',
      'Responder consultas sobre el archivo del proyecto Residencial Ventura.',
      'Cumplir obligaciones legales o contractuales cuando corresponda.',
    ],
  },
  {
    titulo: '4. Base legal y consentimiento',
    parrafos: [
      'Tratamos tus datos sobre la base de tu consentimiento libre, previo, expreso e informado, que otorgas al marcar la casilla de aceptación del formulario, conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador (LOPDP).',
      'No vendemos, alquilamos ni cedemos tus datos a terceros para fines publicitarios ajenos al proyecto.',
    ],
  },
  {
    titulo: '5. Conservación de los datos',
    parrafos: [
      'Conservamos tus datos mientras exista tu interés en recibir información del próximo proyecto o mientras sea necesario para cumplir una obligación legal. Cuando dejen de ser necesarios, los eliminamos o anonimizamos de forma segura.',
    ],
  },
  {
    titulo: '6. Tus derechos',
    parrafos: [
      'Puedes ejercer tus derechos de acceso, rectificación, actualización, eliminación, oposición y portabilidad escribiendo a los canales de contacto indicados. Responderemos en el plazo que establece la normativa aplicable.',
      `Para ejercerlos, contáctanos al ${sitio.telefonoMostrar} o por WhatsApp al ${sitio.whatsappMostrar}.`,
    ],
  },
  {
    titulo: '7. Seguridad y cambios',
    parrafos: [
      'Aplicamos medidas técnicas y organizativas razonables para proteger tus datos frente a accesos no autorizados, pérdida o alteración.',
      'Si cambiamos esta política, publicaremos la versión actualizada en esta misma página. La fecha de la última actualización aparece al pie.',
    ],
  },
]

function PoliticaPrivacidad() {
  return (
    <main className="bg-ventura-papel pb-20 pt-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-ventura-morado transition-colors hover:text-ventura-morado-oscuro"
        >
          <ArrowLeft className="size-3.5" />
          Volver al archivo
        </a>

        <div className="mt-6 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-ventura-morado/10 text-ventura-morado">
            <ShieldCheck className="size-5" />
          </span>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ventura-morado">
            Documento legal
          </p>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-[-0.03em] text-ventura-noche sm:text-4xl">
          Política de privacidad
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ventura-texto/75">
          Esta política explica cómo {sitio.nombre} trata los datos personales que recibimos a
          través del formulario de contacto y de los canales de atención del proyecto.
        </p>

        <div className="mt-8 rounded-xl border border-ventura-linea bg-white p-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ventura-texto/45">
            Estado del proyecto
          </p>
          <p className="mt-1 font-display text-sm font-bold text-ventura-noche">
            {sitio.estatus}. La web es un archivo del proyecto; el formulario se usa para el próximo
            lanzamiento.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {SECCIONES.map((seccion) => (
            <section key={seccion.titulo}>
              <h2 className="font-display text-lg font-extrabold tracking-[-0.01em] text-ventura-noche">
                {seccion.titulo}
              </h2>
              {seccion.parrafos.map((parrafo) => (
                <p key={parrafo} className="mt-2 text-sm leading-relaxed text-ventura-texto/80">
                  {parrafo}
                </p>
              ))}
              {seccion.lista ? (
                <ul className="mt-3 space-y-1.5 pl-5">
                  {seccion.lista.map((item) => (
                    <li
                      key={item}
                      className="list-disc text-sm leading-relaxed text-ventura-texto/80 marker:text-ventura-morado"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 rounded-xl border border-ventura-morado/25 bg-ventura-morado-suave/70 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-ventura-noche">¿Tienes una consulta?</p>
            <p className="mt-1 text-xs text-ventura-texto/70">
              Escríbenos y la respondemos por WhatsApp o por teléfono.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={urlWhatsapp('Hola, tengo una consulta sobre la política de privacidad.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ventura-morado px-4 py-2.5 text-[11px] font-bold text-white transition-colors hover:bg-ventura-morado-oscuro"
            >
              <WhatsAppIcon className="size-3.5" />
              WhatsApp
            </a>
            <a
              href={`tel:+${sitio.telefonos[0]!.llamada}`}
              className="inline-flex items-center gap-2 rounded-full border border-ventura-linea bg-white px-4 py-2.5 text-[11px] font-bold text-ventura-noche transition-colors hover:border-ventura-morado/50 hover:text-ventura-morado"
            >
              <Phone className="size-3.5" />
              {sitio.telefonoMostrar}
            </a>
          </div>
        </div>

        <p className="mt-8 text-[10px] uppercase tracking-[0.12em] text-ventura-texto/40">
          Última actualización: diciembre de 2026
        </p>
      </div>
    </main>
  )
}
