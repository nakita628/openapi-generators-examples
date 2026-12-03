import { initTRPC } from '@trpc/server'
import { areasRouter } from './areas'
import { eventsRouter } from './events'
import { jurisdictionRouter } from './jurisdiction'
import { jurisdictiongeographyRouter } from './jurisdictiongeography'

const t = initTRPC.create()

export const appRouter = t.router({
  areas: areasRouter,
  events: eventsRouter,
  jurisdiction: jurisdictionRouter,
  jurisdictiongeography: jurisdictiongeographyRouter,
})
