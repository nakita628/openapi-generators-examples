import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CounterMapSchema,
  DailyInvocationStatisticSchema,
  TestConformanceMetricSchema,
  TestResultSummarySchema,
  WeightedMetricValueSchema,
} from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsConformanceAggregate: t.procedure
    .output(v.array(WeightedMetricValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsConformanceServiceServiceId: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(TestConformanceMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsGlobal: t.procedure
    .input(v.partial(v.object({ day: v.string() })))
    .output(DailyInvocationStatisticSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsGlobalLatest: t.procedure
    .input(v.partial(v.object({ limit: v.pipe(v.number(), v.integer()) })))
    .output(CounterMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsTop: t.procedure
    .input(v.partial(v.object({ day: v.string(), limit: v.pipe(v.number(), v.integer()) })))
    .output(v.array(DailyInvocationStatisticSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsServiceNameServiceVersion: t.procedure
    .input(
      v.object({
        serviceName: v.string(),
        serviceVersion: v.string(),
        day: v.optional(v.string()),
      }),
    )
    .output(DailyInvocationStatisticSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsTestsLatest: t.procedure
    .input(v.partial(v.object({ limit: v.pipe(v.number(), v.integer()) })))
    .output(v.array(TestResultSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
