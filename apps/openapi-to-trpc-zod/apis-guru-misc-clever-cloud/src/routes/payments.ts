import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaymentProviderSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  getPaymentsAssetsPayButtonTokenButtonPng: t.procedure
    .input(z.object({ token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsCouponsName: t.procedure.input(z.object({ name: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentsProviders: t.procedure.output(z.array(PaymentProviderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentsTokensStripe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPaymentsBidEndStripe: t.procedure.input(z.object({ bid: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
