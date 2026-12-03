import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelPaymentRequestSchema,
  CancelPaymentResponseSchema,
  ConfirmPaymentRequestSchema,
  ConfirmPaymentResponseSchema,
  IdealPaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  postPaymentsCancel: t.procedure
    .input(CancelPaymentRequestSchema)
    .output(CancelPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsConfirm: t.procedure
    .input(ConfirmPaymentRequestSchema)
    .output(ConfirmPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsDetails: t.procedure
    .input(IdealPaymentDetailsRequestSchema)
    .output(PaymentDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
