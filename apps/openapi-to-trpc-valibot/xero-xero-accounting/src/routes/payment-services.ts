import { initTRPC, TRPCError } from '@trpc/server'
import { PaymentServicesSchema } from '../components'

const t = initTRPC.create()

export const PaymentServicesRouter = t.router({
  getPaymentServices: t.procedure.output(PaymentServicesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPaymentServices: t.procedure
    .input(PaymentServicesSchema)
    .output(PaymentServicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
