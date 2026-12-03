import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BillableMetricBaseInputSchema,
  BillableMetricCreateInputSchema,
  BillableMetricEvaluateExpressionInputSchema,
  BillableMetricEvaluateExpressionResultSchema,
  BillableMetricSchema,
  BillableMetricsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const billableMetricsRouter = t.router({
  getBillableMetrics: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(BillableMetricsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillableMetrics: t.procedure
    .input(BillableMetricCreateInputSchema)
    .output(BillableMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillableMetricsEvaluateExpression: t.procedure
    .input(BillableMetricEvaluateExpressionInputSchema)
    .output(BillableMetricEvaluateExpressionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillableMetricsCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['storage'] }) }))
    .output(BillableMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillableMetricsCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['storage'] }),
        billable_metric: BillableMetricBaseInputSchema,
      }),
    )
    .output(BillableMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillableMetricsCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['storage'] }) }))
    .output(BillableMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
