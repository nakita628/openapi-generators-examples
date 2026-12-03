import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(AnalyticsSpendingSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsSpendingSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsSpendingBreakdownSearch: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsSpendingBreakdownSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsSpendingBreakdownResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsIncomeSearch: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsIncomeSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsIncomeSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsIncomeBreakdownSearch: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsIncomeBreakdownSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsIncomeBreakdownResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsCashflowSearch: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsCashflowSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsCashflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsTotalWealthSearch: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsTotalWealthSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsTotalWealthSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsTotalWealthBreakdownSearch: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyticsTotalWealthBreakdownSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsTotalWealthBreakdownResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
