import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const shippingRouter = t.router({
  getShippingProviders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShippingRegions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
