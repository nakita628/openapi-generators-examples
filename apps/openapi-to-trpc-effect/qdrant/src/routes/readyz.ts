import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const readyzRouter = t.router({
  getReadyz: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
