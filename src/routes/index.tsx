import { createFileRoute } from '@tanstack/react-router'
import { VenturaHome } from '~/components/ventura/VenturaHome'
import { sitio } from '~/data/site'

export const Route = createFileRoute('/')({
  head: () => ({
    links: [{ rel: 'canonical', href: `${sitio.dominio}/` }],
  }),
  component: VenturaHome,
})
