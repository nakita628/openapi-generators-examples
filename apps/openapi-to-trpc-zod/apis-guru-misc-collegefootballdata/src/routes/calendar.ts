import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WeekSchema } from '../components'

const t = initTRPC.create()

export const calendarRouter = t.router({
  getCalendar: t.procedure
    .input(z.object({ year: z.int() }))
    .output(z.array(WeekSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
