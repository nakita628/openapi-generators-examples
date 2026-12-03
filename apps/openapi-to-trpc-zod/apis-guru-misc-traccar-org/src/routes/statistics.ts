import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatisticsSchema } from '../components'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  getStatistics: t.procedure
    .input(
      z.object({ from: z.iso.datetime({ offset: true }), to: z.iso.datetime({ offset: true }) }),
    )
    .output(z.array(StatisticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
