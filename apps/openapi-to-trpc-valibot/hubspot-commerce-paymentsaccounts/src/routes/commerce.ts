import { initTRPC, TRPCError } from '@trpc/server'
import { PaymentAccountViewSchema } from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePaymentAccounts202609Status: t.procedure.output(PaymentAccountViewSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
