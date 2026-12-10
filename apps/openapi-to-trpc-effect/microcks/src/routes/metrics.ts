import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CounterMapSchema,
  DailyInvocationStatisticSchema,
  TestConformanceMetricSchema,
  TestResultSummarySchema,
  WeightedMetricValueSchema,
} from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsInvocationsGlobal: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ day: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(DailyInvocationStatisticSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsConformanceAggregate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WeightedMetricValueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsConformanceServiceServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TestConformanceMetricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsTop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          day: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DailyInvocationStatisticSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsServiceNameServiceVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceName: Schema.String,
          serviceVersion: Schema.String,
          day: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DailyInvocationStatisticSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsGlobalLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CounterMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsTestsLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TestResultSummarySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
