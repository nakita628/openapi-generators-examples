import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const userAgentRouter = t.router({
  getUserAgent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
