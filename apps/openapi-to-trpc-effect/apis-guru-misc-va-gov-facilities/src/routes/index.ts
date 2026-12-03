import { initTRPC } from '@trpc/server'
import { facilitiesRouter } from './facilities'
import { idsRouter } from './ids'
import { nearbyRouter } from './nearby'

const t = initTRPC.create()

export const appRouter = t.router({
  facilities: facilitiesRouter,
  ids: idsRouter,
  nearby: nearbyRouter,
})
