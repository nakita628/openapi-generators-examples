import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  PaymentServiceProviderCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const paymentServiceProviderCredentialRouter = t.router({
  getPaymentServiceProviderCredentialItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(PaymentServiceProviderCredentialReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentServiceProviderCredential: t.procedure
    .input(PaymentServiceProviderCredentialSchema)
    .output(PaymentServiceProviderCredentialCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
