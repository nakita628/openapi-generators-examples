import { initTRPC, TRPCError } from '@trpc/server'
import {
  IndicativeQuoteRequestSchema,
  IndicativeQuoteResponseSchema,
  PaymentRequirementsRequestSchema,
  PaymentRequirementsResponseSchema,
  TransactionPaymentRequestSchema,
  TransferResponseSchema,
} from '../components'

const t = initTRPC.create()

export const payRouter = t.router({
  postPay: t.procedure
    .input(TransactionPaymentRequestSchema)
    .output(TransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayIndicativeQuote: t.procedure
    .input(IndicativeQuoteRequestSchema)
    .output(IndicativeQuoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayFields: t.procedure
    .input(PaymentRequirementsRequestSchema)
    .output(PaymentRequirementsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
