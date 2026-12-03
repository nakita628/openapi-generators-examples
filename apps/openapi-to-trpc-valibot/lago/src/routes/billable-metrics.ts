import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        }),
      ),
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
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }))
    .output(BillableMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillableMetricsCode: t.procedure
    .input(
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })),
        billable_metric: BillableMetricBaseInputSchema,
      }),
    )
    .output(BillableMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillableMetricsCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }))
    .output(BillableMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
