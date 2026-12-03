import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const warmupRouter = t.router({
  getWarmup: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
