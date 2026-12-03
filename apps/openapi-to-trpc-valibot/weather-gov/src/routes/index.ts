import { initTRPC } from '@trpc/server'
import { alertsRouter } from './alerts'
import { aviationRouter } from './aviation'
import { glossaryRouter } from './glossary'
import { gridpointsRouter } from './gridpoints'
import { iconsRouter } from './icons'
import { thumbnailsRouter } from './thumbnails'
import { stationsRouter } from './stations'
import { officesRouter } from './offices'
import { pointsRouter } from './points'
import { radarRouter } from './radar'
import { radioRouter } from './radio'
import { productsRouter } from './products'
import { zonesRouter } from './zones'

const t = initTRPC.create()

export const appRouter = t.router({
  alerts: alertsRouter,
  aviation: aviationRouter,
  glossary: glossaryRouter,
  gridpoints: gridpointsRouter,
  icons: iconsRouter,
  thumbnails: thumbnailsRouter,
  stations: stationsRouter,
  offices: officesRouter,
  points: pointsRouter,
  radar: radarRouter,
  radio: radioRouter,
  products: productsRouter,
  zones: zonesRouter,
})
