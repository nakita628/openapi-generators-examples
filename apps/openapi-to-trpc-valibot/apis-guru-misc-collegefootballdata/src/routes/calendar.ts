import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WeekSchema } from '../components'

const t = initTRPC.create()

export const calendarRouter = t.router({
  getCalendar: t.procedure
    .input(v.object({ year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(WeekSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
