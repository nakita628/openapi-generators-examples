import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const decisionsRouter = t.router({
  getDecisions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
