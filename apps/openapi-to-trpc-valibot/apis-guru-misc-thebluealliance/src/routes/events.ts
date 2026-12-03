import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSchema, EventSimpleSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsYear: t.procedure
    .input(v.object({ year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsYearKeys: t.procedure
    .input(v.object({ year: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsYearSimple: t.procedure
    .input(v.object({ year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(EventSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
