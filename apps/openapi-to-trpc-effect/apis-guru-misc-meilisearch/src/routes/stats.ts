import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
