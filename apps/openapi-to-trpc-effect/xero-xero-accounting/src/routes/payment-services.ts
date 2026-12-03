import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentServicesSchema } from '../components'

const t = initTRPC.create()

export const PaymentServicesRouter = t.router({
  getPaymentServices: t.procedure
    .output(Schema.toStandardSchemaV1(PaymentServicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentServices: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentServicesSchema))
    .output(Schema.toStandardSchemaV1(PaymentServicesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
