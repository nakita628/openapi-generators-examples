import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PaymentProfileCreateRequestSchema,
  PaymentProfileCreateResponseSchema,
  PaymentProfileGetRequestSchema,
  PaymentProfileGetResponseSchema,
  PaymentProfileRemoveRequestSchema,
  PaymentProfileRemoveResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentProfileRouter = t.router({
  postPaymentProfileCreate: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentProfileCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentProfileCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentProfileGet: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentProfileGetRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentProfileGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentProfileRemove: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentProfileRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentProfileRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
