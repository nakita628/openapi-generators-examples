import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateTrafficAllocationDTOSchema,
  TrafficAllocationLatestResponseDTOSchema,
  TrafficAllocationPaginatedResponseSchema,
  TrafficAllocationSchema,
  TrafficTabMetricsDTOSchema,
} from '../components'

export const getTrafficAllocations = os
  .route({
    method: 'GET',
    path: '/traffic-allocations',
    tags: ['Traffic Allocations'],
    summary: 'List traffic allocations',
    description: "The append-only history of an assistant's allocations, newest first.",
  })
  .input(
    z.object({
      assistantId: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
    }),
  )
  .output(TrafficAllocationPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrafficAllocations = os
  .route({
    method: 'POST',
    path: '/traffic-allocations',
    tags: ['Traffic Allocations'],
    summary: 'Create traffic allocation',
    description:
      "Creates a new traffic allocation for an assistant, replacing the one currently in effect. To start or adjust a split, send targets naming published versions (such as \"v7\") with percentages totaling 100; allocationIntent is inferred as 'explicit'. To stop splitting and send every call to the newest published version, send allocationIntent 'follow-latest' with no targets field; stopping always names its intent, so a dropped targets field can never end a split by accident.",
    successStatus: 201,
  })
  .input(CreateTrafficAllocationDTOSchema)
  .output(TrafficAllocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrafficAllocationsLatest = os
  .route({
    method: 'GET',
    path: '/traffic-allocations/latest',
    tags: ['Traffic Allocations'],
    summary: 'Get latest traffic allocation',
    description:
      'The allocation currently in effect for the assistant, with its targets. The response carries no allocation field when traffic splitting has never been configured.',
  })
  .input(z.object({ assistantId: z.string() }))
  .output(TrafficAllocationLatestResponseDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrafficAllocationsMetrics = os
  .route({
    method: 'GET',
    path: '/traffic-allocations/metrics',
    tags: ['Traffic Allocations'],
    summary: 'Get traffic split metrics',
    description:
      "Per-assistant-version call metrics over a time window: call counts, configured vs actual traffic share, duration, cost per minute, latency, ended reasons, a bucketed timeseries, and optional structured output aggregations. Calls with no assistant version are reported as an 'unversioned' row.",
  })
  .input(
    z.object({
      assistantId: z.string(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
      bucket: z.enum(['hour', 'day']).exactOptional(),
      structuredOutputIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()).max(5),
        )
        .exactOptional(),
    }),
  )
  .output(TrafficTabMetricsDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrafficAllocationsId = os
  .route({
    method: 'GET',
    path: '/traffic-allocations/{id}',
    tags: ['Traffic Allocations'],
    summary: 'Get traffic allocation',
    description: 'Returns a single allocation by id, including its targets and actor attribution.',
  })
  .input(z.object({ id: z.string() }))
  .output(TrafficAllocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
