import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillableMetricsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillableMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(BillableMetricCreateInputSchema))
    .output(Schema.toStandardSchemaV1(BillableMetricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillableMetricsEvaluateExpression: t.procedure
    .input(Schema.toStandardSchemaV1(BillableMetricEvaluateExpressionInputSchema))
    .output(Schema.toStandardSchemaV1(BillableMetricEvaluateExpressionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillableMetricsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['storage'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillableMetricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillableMetricsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          billable_metric: BillableMetricBaseInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillableMetricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillableMetricsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['storage'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillableMetricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
