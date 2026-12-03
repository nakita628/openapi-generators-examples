import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  getBillingPaymentMethods: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentMethodSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
