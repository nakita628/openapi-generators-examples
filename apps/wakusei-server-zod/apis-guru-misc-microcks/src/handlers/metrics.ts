import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CounterMapSchema,
  DailyInvocationStatisticSchema,
  TestConformanceMetricSchema,
  TestResultSummarySchema,
  WeightedMetricValueSchema,
} from '../components'

export const getMetricsConformanceAggregate = os
  .route({
    method: 'GET',
    path: '/metrics/conformance/aggregate',
    tags: ['metrics'],
    summary: 'Get aggregation of conformance metrics',
    successDescription: 'Get aggregated coverage metric value',
  })
  .output(z.array(WeightedMetricValueSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsConformanceServiceServiceId = os
  .route({
    method: 'GET',
    path: '/metrics/conformance/service/{serviceId}',
    tags: ['metrics'],
    summary: 'Get conformance metrics for a Service',
    successDescription: 'Test coverage metric for Service',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(TestConformanceMetricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsInvocationsGlobal = os
  .route({
    method: 'GET',
    path: '/metrics/invocations/global',
    tags: ['metrics'],
    summary: 'Get aggregated invocation statistics for a day',
    successDescription: 'Aggregated invocation statistics for specified day',
  })
  .input(z.object({ day: z.string().exactOptional() }))
  .output(DailyInvocationStatisticSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsInvocationsGlobalLatest = os
  .route({
    method: 'GET',
    path: '/metrics/invocations/global/latest',
    tags: ['metrics'],
    summary: 'Get aggregated invocations statistics for latest days',
    successDescription:
      'A map where keys are day (formatted using yyyyMMdd pattern) and values are counter of invocations on this day',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(CounterMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsInvocationsTop = os
  .route({
    method: 'GET',
    path: '/metrics/invocations/top',
    tags: ['metrics'],
    summary: 'Get top invocation statistics for a day',
    successDescription: 'Top invocations for a defined day',
  })
  .input(
    z.object({
      day: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(DailyInvocationStatisticSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsInvocationsServiceNameServiceVersion = os
  .route({
    method: 'GET',
    path: '/metrics/invocations/{serviceName}/{serviceVersion}',
    tags: ['metrics'],
    summary: 'Get invocation statistics for Service',
    successDescription: 'Invocation statistics for service for specified day',
  })
  .input(
    z.object({
      serviceName: z.string(),
      serviceVersion: z.string(),
      day: z.string().exactOptional(),
    }),
  )
  .output(DailyInvocationStatisticSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsTestsLatest = os
  .route({
    method: 'GET',
    path: '/metrics/tests/latest',
    tags: ['metrics'],
    summary: 'Get latest tests results',
    successDescription: 'Test results summary for specified <limit> last days.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TestResultSummarySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
