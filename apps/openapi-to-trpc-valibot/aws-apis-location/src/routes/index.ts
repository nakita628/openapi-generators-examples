import { initTRPC } from '@trpc/server'
import { trackingRouter } from './tracking'
import { geofencingRouter } from './geofencing'
import { routesRouter } from './routes'
import { metadataRouter } from './metadata'
import { mapsRouter } from './maps'
import { placesRouter } from './places'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  tracking: trackingRouter,
  geofencing: geofencingRouter,
  routes: routesRouter,
  metadata: metadataRouter,
  maps: mapsRouter,
  places: placesRouter,
  tags: tagsRouter,
})
