import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CashflowReportGetRequestSchema,
  CashflowReportGetResponseSchema,
  CashflowReportInsightsGetRequestSchema,
  CashflowReportInsightsGetResponseSchema,
  CashflowReportRefreshRequestSchema,
  CashflowReportRefreshResponseSchema,
  CashflowReportTransactionsGetRequestSchema,
  CashflowReportTransactionsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const cashflowReportRouter = t.router({
  postCashflowReportRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(CashflowReportRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(CashflowReportRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCashflowReportGet: t.procedure
    .input(Schema.toStandardSchemaV1(CashflowReportGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CashflowReportGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCashflowReportTransactionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CashflowReportTransactionsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CashflowReportTransactionsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCashflowReportInsightsGet: t.procedure
    .input(Schema.toStandardSchemaV1(CashflowReportInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CashflowReportInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
