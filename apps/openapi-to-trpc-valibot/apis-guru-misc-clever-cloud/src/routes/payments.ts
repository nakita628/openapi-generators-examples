import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaymentProviderSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  getPaymentsAssetsPayButtonTokenButtonPng: t.procedure
    .input(v.object({ token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsCouponsName: t.procedure.input(v.object({ name: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentsProviders: t.procedure.output(v.array(PaymentProviderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentsTokensStripe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPaymentsBidEndStripe: t.procedure.input(v.object({ bid: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
