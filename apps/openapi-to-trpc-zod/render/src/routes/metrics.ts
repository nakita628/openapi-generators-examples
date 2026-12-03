import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsCpu: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resolutionSeconds: z
          .number()
          .min(30)
          .default(60)
          .meta({ examples: [60] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['srv-xxxxx,dpg-xxxxx,red-xxxxx'] })
          .exactOptional(),
        service: z
          .string()
          .meta({ examples: ['srv-xxxxx'] })
          .exactOptional(),
        project: z
          .string()
          .meta({ examples: ['prj-xxxxx'] })
          .exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['evm-xxxxx'] })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['srv-xxxxx-yyyy'] })
          .exactOptional(),
        aggregationMethod: z.enum(['AVG', 'MAX', 'MIN']).exactOptional(),
        region: z
          .string()
          .meta({ examples: ['oregon'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z
            .object({
              labels: z
                .array(
                  z
                    .object({
                      field: z.string().meta({ examples: ['service'] }),
                      value: z.string().meta({ examples: ['srv-xxxxx'] }),
                    })
                    .meta({ description: 'A time series datapoint label' }),
                )
                .meta({ description: 'List of labels describing the time series' }),
              values: z
                .array(
                  z
                    .object({
                      timestamp: z.iso
                        .datetime({ offset: true })
                        .meta({ examples: ['2021-06-17T08:15:30Z'] }),
                      value: z.number().meta({ examples: [1] }),
                    })
                    .meta({ description: 'A time series datapoint value' }),
                )
                .meta({ description: 'The values of the time series' }),
              unit: z.string().meta({ examples: ['GB'] }),
            })
            .meta({ description: 'A time series data point' }),
        )
        .meta({ description: 'A collection of time series' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsCpuLimit: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsCpuTarget: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMemory: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMemoryLimit: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMemoryTarget: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsHttpRequests: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        aggregateBy: z.enum(['statusCode', 'host']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsHttpLatency: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        host: z
          .string()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        path: z
          .string()
          .meta({ examples: ['/graphql'] })
          .exactOptional(),
        quantile: z
          .float32()
          .meta({ examples: [0.99] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsBandwidth: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['srv-xxxxx'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsBandwidthSources: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              labels: z
                .object({
                  resource: z
                    .string()
                    .meta({ examples: ['srv-abc123'] })
                    .exactOptional(),
                  trafficSource: z
                    .enum(['total', 'http', 'websocket', 'nat', 'privatelink'])
                    .meta({ examples: ['http'] })
                    .exactOptional(),
                })
                .exactOptional(),
              values: z
                .array(
                  z.object({
                    timestamp: z
                      .int()
                      .meta({ examples: [1709856000] })
                      .exactOptional(),
                    value: z
                      .number()
                      .meta({ examples: [100] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsDiskUsage: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsDiskCapacity: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsInstanceCount: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsActiveConnections: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['dpg-xxxxx,red-xxxxx'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsReplicationLag: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['dpg-xxxxx'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsFiltersApplication: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            filter: z.literal('instance').exactOptional(),
            values: z.array(z.string().meta({ examples: ['srv-xxxxx-yyyy'] })).exactOptional(),
          }),
        )
        .meta({ description: 'A collection of filter values for application metrics' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsFiltersHttp: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        statusCode: z
          .string()
          .meta({ examples: ['200'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            filter: z.enum(['host', 'statusCode']).exactOptional(),
            values: z.array(z.string().meta({ examples: ['api.example.com'] })).exactOptional(),
          }),
        )
        .meta({ description: 'A collection of filter values for HTTP metrics' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsFiltersPath: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(z.string().meta({ examples: ['/user/*'] }))
        .meta({ description: 'A collection of suggested paths to filter by' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsTaskRunsQueued: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['tsk-xxxxx'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsTaskRunsCompleted: t.procedure
    .input(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        state: z.enum(['succeeded', 'failed']).exactOptional(),
        aggregateBy: z.literal('state').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
