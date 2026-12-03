import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  getStatisticsSms: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatisticsVoice: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
