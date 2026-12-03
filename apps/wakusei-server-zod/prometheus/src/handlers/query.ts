import { os } from '@orpc/server'
import * as z from 'zod'
import { QueryOutputBodySchema } from '../components'

export const getQuery = os
  .route({
    method: 'GET',
    path: '/query',
    tags: ['query'],
    summary: 'Evaluate an instant query',
    successDescription: 'Query executed successfully.',
  })
  .input(
    z.object({
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      time: z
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
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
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
  .output(QueryOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuery = os
  .route({
    method: 'POST',
    path: '/query',
    tags: ['query'],
    summary: 'Evaluate an instant query',
    successDescription: 'Instant query executed successfully.',
  })
  .output(QueryOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
