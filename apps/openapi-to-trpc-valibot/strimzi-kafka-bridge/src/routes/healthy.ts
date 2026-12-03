import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const healthyRouter = t.router({
  getHealthy: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
