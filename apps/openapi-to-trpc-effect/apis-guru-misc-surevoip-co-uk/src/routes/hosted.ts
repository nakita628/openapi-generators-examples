import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const hostedRouter = t.router({
  getHosted: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
