import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.array(WeightedMetricValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsConformanceServiceServiceId: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(TestConformanceMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsGlobal: t.procedure
    .input(z.object({ day: z.string().exactOptional() }))
    .output(DailyInvocationStatisticSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsGlobalLatest: t.procedure
    .input(z.object({ limit: z.int().exactOptional() }))
    .output(CounterMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsTop: t.procedure
    .input(z.object({ day: z.string().exactOptional(), limit: z.int().exactOptional() }))
    .output(z.array(DailyInvocationStatisticSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInvocationsServiceNameServiceVersion: t.procedure
    .input(
      z.object({
        serviceName: z.string(),
        serviceVersion: z.string(),
        day: z.string().exactOptional(),
      }),
    )
    .output(DailyInvocationStatisticSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsTestsLatest: t.procedure
    .input(z.object({ limit: z.int().exactOptional() }))
    .output(z.array(TestResultSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
