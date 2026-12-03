import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DailyUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const dailyUsageRouter = t.router({
  getDailyUsageDate: t.procedure
    .input(z.object({ date: z.iso.date().length(10) }))
    .output(DailyUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
