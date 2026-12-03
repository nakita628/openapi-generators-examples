import { initTRPC, TRPCError } from '@trpc/server'
import { StatsEventsListSchema } from '../components'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  postStatistics: t.procedure.input(StatsEventsListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
