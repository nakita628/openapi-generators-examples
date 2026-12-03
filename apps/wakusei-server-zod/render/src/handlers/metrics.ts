import { os } from '@orpc/server'
import * as z from 'zod'

export const getMetricsCpu = os
  .route({
    method: 'GET',
    path: '/metrics/cpu',
    tags: ['Metrics'],
    summary: 'Get CPU usage',
    description: 'Get CPU usage for one or more resources.\n',
    successDescription: 'A successful response',
  })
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(30),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsCpuLimit = os
  .route({
    method: 'GET',
    path: '/metrics/cpu-limit',
    tags: ['Metrics'],
    summary: 'Get CPU limit',
    description: 'Get the CPU limit for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsCpuTarget = os
  .route({
    method: 'GET',
    path: '/metrics/cpu-target',
    tags: ['Metrics'],
    summary: 'Get CPU target',
    description: 'Get CPU target for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMemory = os
  .route({
    method: 'GET',
    path: '/metrics/memory',
    tags: ['Metrics'],
    summary: 'Get memory usage',
    description: 'Get memory usage for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMemoryLimit = os
  .route({
    method: 'GET',
    path: '/metrics/memory-limit',
    tags: ['Metrics'],
    summary: 'Get memory limit',
    description: 'Get the memory limit for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMemoryTarget = os
  .route({
    method: 'GET',
    path: '/metrics/memory-target',
    tags: ['Metrics'],
    summary: 'Get memory target',
    description: 'Get memory target for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsHttpRequests = os
  .route({
    method: 'GET',
    path: '/metrics/http-requests',
    tags: ['Metrics'],
    summary: 'Get HTTP request count',
    description: 'Get the HTTP request count for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsHttpLatency = os
  .route({
    method: 'GET',
    path: '/metrics/http-latency',
    tags: ['Metrics'],
    summary: 'Get HTTP latency',
    description: 'Get HTTP latency metrics for one or more resources.\n',
  })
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .meta({ examples: [0.99] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsBandwidth = os
  .route({
    method: 'GET',
    path: '/metrics/bandwidth',
    tags: ['Metrics'],
    summary: 'Get bandwidth usage',
    description: 'Get bandwidth usage for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsBandwidthSources = os
  .route({
    method: 'GET',
    path: '/metrics/bandwidth-sources',
    tags: ['Metrics'],
    summary: 'Get bandwidth usage breakdown by traffic source',
    description:
      'Get bandwidth usage for one or more resources broken down by traffic source (HTTP, WebSocket, NAT, PrivateLink).\n\nReturns hourly data points with traffic source breakdown. Traffic source data is available from March 9, 2025 onwards.\nQueries for earlier dates will return a 400 Bad Request error.\n',
    successDescription: 'A successful response with traffic source breakdown',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsDiskUsage = os
  .route({
    method: 'GET',
    path: '/metrics/disk-usage',
    tags: ['Metrics'],
    summary: 'Get disk usage',
    description: 'Get persistent disk usage for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsDiskCapacity = os
  .route({
    method: 'GET',
    path: '/metrics/disk-capacity',
    tags: ['Metrics'],
    summary: 'Get disk capacity',
    description: 'Get persistent disk capacity for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsInstanceCount = os
  .route({
    method: 'GET',
    path: '/metrics/instance-count',
    tags: ['Metrics'],
    summary: 'Get instance count',
    description: 'Get the instance count for one or more resources.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsActiveConnections = os
  .route({
    method: 'GET',
    path: '/metrics/active-connections',
    tags: ['Metrics'],
    summary: 'Get active connection count',
    description:
      'Get the number of active connections for one or more Postgres databases or Redis instances.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsReplicationLag = os
  .route({
    method: 'GET',
    path: '/metrics/replication-lag',
    tags: ['Metrics'],
    summary: 'Get replica lag',
    description: 'Get seconds of replica lag of a Postgres replica.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsFiltersApplication = os
  .route({
    method: 'GET',
    path: '/metrics/filters/application',
    tags: ['Metrics'],
    summary: 'List queryable instance values',
    description: 'List instance values to filter by for one or more resources.\n',
    successDescription: 'A successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsFiltersHttp = os
  .route({
    method: 'GET',
    path: '/metrics/filters/http',
    tags: ['Metrics'],
    summary: 'List queryable status codes and host values',
    description: 'List status codes and host values to filter by for one or more resources.\n',
    successDescription: 'A successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsFiltersPath = os
  .route({
    method: 'GET',
    path: '/metrics/filters/path',
    tags: ['Metrics'],
    summary: 'List queryable paths',
    description:
      'The path suggestions are based on the most recent 5000 log lines as filtered by the provided filters',
    successDescription: 'A successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsTaskRunsQueued = os
  .route({
    method: 'GET',
    path: '/metrics/task-runs-queued',
    tags: ['Metrics'],
    summary: 'Get task runs queued count',
    description: 'Get the total number of task runs queued for one or more tasks.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsTaskRunsCompleted = os
  .route({
    method: 'GET',
    path: '/metrics/task-runs-completed',
    tags: ['Metrics'],
    summary: 'Get task runs completed count',
    description:
      'Get the total number of task runs completed for one or more tasks. Optionally filter by state (succeeded/failed) or aggregate by state.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
