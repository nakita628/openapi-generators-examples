import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const networksRouter = t.router({
  getNetworks: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
