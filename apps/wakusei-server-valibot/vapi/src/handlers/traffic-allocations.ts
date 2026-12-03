import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      assistantId: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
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
  .input(v.object({ assistantId: v.string() }))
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
    v.object({
      assistantId: v.string(),
      from: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      bucket: v.optional(v.picklist(['hour', 'day'])),
      structuredOutputIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
          v.maxLength(5),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .output(TrafficAllocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
