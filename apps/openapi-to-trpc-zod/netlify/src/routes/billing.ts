import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  getBillingPaymentMethods: t.procedure.output(z.array(PaymentMethodSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
