import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(TransactionPaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayIndicativeQuote: t.procedure
    .input(Schema.toStandardSchemaV1(IndicativeQuoteRequestSchema))
    .output(Schema.toStandardSchemaV1(IndicativeQuoteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayFields: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentRequirementsRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentRequirementsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
