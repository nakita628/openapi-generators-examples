import { initTRPC, TRPCError } from '@trpc/server'
import { GetStatisticsResponseSchema } from '../components'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  postStatistics1Counts: t.procedure.output(GetStatisticsResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
