import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const cacheRouter = t.router({
  getCache: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
