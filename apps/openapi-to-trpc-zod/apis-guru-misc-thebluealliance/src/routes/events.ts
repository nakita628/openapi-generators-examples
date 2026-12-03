import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema, EventSimpleSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsYear: t.procedure
    .input(z.object({ year: z.int() }))
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsYearKeys: t.procedure
    .input(z.object({ year: z.int() }))
    .output(z.array(z.string()).meta({ description: 'Array of Event Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsYearSimple: t.procedure
    .input(z.object({ year: z.int() }))
    .output(z.array(EventSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
