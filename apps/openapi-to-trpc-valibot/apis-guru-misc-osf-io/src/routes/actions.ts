import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const actionsRouter = t.router({
  getActions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
