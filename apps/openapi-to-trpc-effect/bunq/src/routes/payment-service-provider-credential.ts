import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  PaymentServiceProviderCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const paymentServiceProviderCredentialRouter = t.router({
  getPaymentServiceProviderCredentialItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(PaymentServiceProviderCredentialReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentServiceProviderCredential: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentServiceProviderCredentialSchema))
    .output(Schema.toStandardSchemaV1(PaymentServiceProviderCredentialCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
