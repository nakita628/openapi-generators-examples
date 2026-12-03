import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const portingRouter = t.router({
  getPorting: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
