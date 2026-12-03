import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetrics: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
