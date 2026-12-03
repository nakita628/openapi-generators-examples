import { initTRPC } from '@trpc/server'
import { museumHoursRouter } from './museum-hours'
import { specialEventsRouter } from './special-events'
import { ticketsRouter } from './tickets'

const t = initTRPC.create()

export const appRouter = t.router({
  museumHours: museumHoursRouter,
  specialEvents: specialEventsRouter,
  tickets: ticketsRouter,
})
