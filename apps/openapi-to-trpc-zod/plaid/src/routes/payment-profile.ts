import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(PaymentProfileCreateRequestSchema)
    .output(PaymentProfileCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentProfileGet: t.procedure
    .input(PaymentProfileGetRequestSchema)
    .output(PaymentProfileGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentProfileRemove: t.procedure
    .input(PaymentProfileRemoveRequestSchema)
    .output(PaymentProfileRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
