import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnything: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
