import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const providerRouter = t.router({
  getProvider: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
