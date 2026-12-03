import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  getBillingPaymentMethods: t.procedure.output(v.array(PaymentMethodSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
