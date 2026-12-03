import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InvestmentsAuthGetRequestSchema,
  InvestmentsAuthGetResponseSchema,
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsHoldingsGetResponseSchema,
  InvestmentsRefreshRequestSchema,
  InvestmentsRefreshResponseSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsTransactionsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const investmentsRouter = t.router({
  postInvestmentsHoldingsGet: t.procedure
    .input(Schema.toStandardSchemaV1(InvestmentsHoldingsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(InvestmentsHoldingsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvestmentsTransactionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(InvestmentsTransactionsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(InvestmentsTransactionsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvestmentsRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(InvestmentsRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(InvestmentsRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvestmentsAuthGet: t.procedure
    .input(Schema.toStandardSchemaV1(InvestmentsAuthGetRequestSchema))
    .output(Schema.toStandardSchemaV1(InvestmentsAuthGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
