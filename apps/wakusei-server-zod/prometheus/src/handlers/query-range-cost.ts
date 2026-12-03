import { os } from '@orpc/server'
import * as z from 'zod'
import { QueryCostOutputBodySchema } from '../components'

export const getQueryRangeCost = os
  .route({
    method: 'GET',
    path: '/query_range_cost',
    tags: ['query'],
    summary: 'Estimate the cost of a range query',
    description:
      'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
    successDescription: 'Range query cost estimated successfully.',
  })
  .input(
    z.object({
      start: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      end: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
      step: z
        .union([
          z.iso
            .duration()
            .meta({
              description:
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Fractional number of seconds.' }),
        ])
        .meta({ description: 'Duration in human-readable or numeric format.' }),
      query: z.string(),
      timeout: z
        .union([
          z.iso
            .duration()
            .meta({
              description:
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Fractional number of seconds.' }),
        ])
        .meta({ description: 'Duration in human-readable or numeric format.' })
        .exactOptional(),
      lookback_delta: z
        .union([
          z.iso
            .duration()
            .meta({
              description:
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Fractional number of seconds.' }),
        ])
        .meta({ description: 'Duration in human-readable or numeric format.' })
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      stats: z.string().exactOptional(),
      cost: z.stringbool().exactOptional(),
      max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      max_query_duration: z
        .union([
          z.iso
            .duration()
            .meta({
              description:
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ description: 'Fractional number of seconds.' }),
        ])
        .meta({ description: 'Duration in human-readable or numeric format.' })
        .exactOptional(),
    }),
  )
  .output(QueryCostOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryRangeCost = os
  .route({
    method: 'POST',
    path: '/query_range_cost',
    tags: ['query'],
    summary: 'Estimate the cost of a range query',
    description:
      'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
    successDescription: 'Range query cost estimated successfully.',
  })
  .output(QueryCostOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
