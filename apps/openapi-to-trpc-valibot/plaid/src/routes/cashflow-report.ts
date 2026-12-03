import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(CashflowReportRefreshRequestSchema)
    .output(CashflowReportRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCashflowReportGet: t.procedure
    .input(CashflowReportGetRequestSchema)
    .output(CashflowReportGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCashflowReportTransactionsGet: t.procedure
    .input(CashflowReportTransactionsGetRequestSchema)
    .output(CashflowReportTransactionsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCashflowReportInsightsGet: t.procedure
    .input(CashflowReportInsightsGetRequestSchema)
    .output(CashflowReportInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
