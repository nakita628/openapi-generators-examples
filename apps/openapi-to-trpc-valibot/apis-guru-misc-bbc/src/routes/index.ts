import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { availabilitiesRouter } from './availabilities'
import { broadcastsRouter } from './broadcasts'
import { groupsRouter } from './groups'
import { imagesRouter } from './images'
import { itemsRouter } from './items'
import { masterBrandsRouter } from './master-brands'
import { peopleRouter } from './people'
import { pipsRouter } from './pips'
import { programmeDetailsRouter } from './programme-details'
import { programmesRouter } from './programmes'
import { promotionsRouter } from './promotions'
import { schedulesRouter } from './schedules'
import { schemaRouter } from './schema'
import { servicesRouter } from './services'
import { v1Router } from './v1'
import { versionsRouter } from './versions'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  availabilities: availabilitiesRouter,
  broadcasts: broadcastsRouter,
  groups: groupsRouter,
  images: imagesRouter,
  items: itemsRouter,
  masterBrands: masterBrandsRouter,
  people: peopleRouter,
  pips: pipsRouter,
  programmeDetails: programmeDetailsRouter,
  programmes: programmesRouter,
  promotions: promotionsRouter,
  schedules: schedulesRouter,
  schema: schemaRouter,
  services: servicesRouter,
  v1: v1Router,
  versions: versionsRouter,
})
