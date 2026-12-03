import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const paymentMethodsRouter = t.router({
  getPaymentMethods: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
