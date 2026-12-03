import { initTRPC } from '@trpc/server'
import { dealItemRouter } from './deal-item'
import { eventRouter } from './event'
import { eventItemRouter } from './event-item'

const t = initTRPC.create()

export const appRouter = t.router({
  dealItem: dealItemRouter,
  event: eventRouter,
  eventItem: eventItemRouter,
})
