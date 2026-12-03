import { initTRPC, TRPCError } from '@trpc/server'
import {
  AnalyticsCashflowResponseSchema,
  AnalyticsCashflowSearchRequestSchema,
  AnalyticsIncomeBreakdownResponseSchema,
  AnalyticsIncomeBreakdownSearchRequestSchema,
  AnalyticsIncomeSearchRequestSchema,
  AnalyticsIncomeSearchResponseSchema,
  AnalyticsSpendingBreakdownResponseSchema,
  AnalyticsSpendingBreakdownSearchRequestSchema,
  AnalyticsSpendingSearchRequestSchema,
  AnalyticsSpendingSearchResponseSchema,
  AnalyticsTotalWealthBreakdownResponseSchema,
  AnalyticsTotalWealthBreakdownSearchRequestSchema,
  AnalyticsTotalWealthSearchRequestSchema,
  AnalyticsTotalWealthSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  postAnalyticsSpendingSearch: t.procedure
    .input(AnalyticsSpendingSearchRequestSchema)
    .output(AnalyticsSpendingSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsSpendingBreakdownSearch: t.procedure
    .input(AnalyticsSpendingBreakdownSearchRequestSchema)
    .output(AnalyticsSpendingBreakdownResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsIncomeSearch: t.procedure
    .input(AnalyticsIncomeSearchRequestSchema)
    .output(AnalyticsIncomeSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsIncomeBreakdownSearch: t.procedure
    .input(AnalyticsIncomeBreakdownSearchRequestSchema)
    .output(AnalyticsIncomeBreakdownResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsCashflowSearch: t.procedure
    .input(AnalyticsCashflowSearchRequestSchema)
    .output(AnalyticsCashflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsTotalWealthSearch: t.procedure
    .input(AnalyticsTotalWealthSearchRequestSchema)
    .output(AnalyticsTotalWealthSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsTotalWealthBreakdownSearch: t.procedure
    .input(AnalyticsTotalWealthBreakdownSearchRequestSchema)
    .output(AnalyticsTotalWealthBreakdownResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
