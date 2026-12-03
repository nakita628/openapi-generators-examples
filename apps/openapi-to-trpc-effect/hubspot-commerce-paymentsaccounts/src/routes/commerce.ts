import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentAccountViewSchema } from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePaymentAccounts202609Status: t.procedure
    .output(Schema.toStandardSchemaV1(PaymentAccountViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
