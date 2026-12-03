import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsHoldingsGetResponseSchema,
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
})
