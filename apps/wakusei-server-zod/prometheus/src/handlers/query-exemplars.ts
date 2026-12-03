import { os } from '@orpc/server'
import * as z from 'zod'
import { QueryExemplarsOutputBodySchema } from '../components'

export const getQueryExemplars = os
  .route({
    method: 'GET',
    path: '/query_exemplars',
    tags: ['query'],
    summary: 'Query exemplars',
    successDescription: 'Exemplars retrieved successfully.',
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
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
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
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
      query: z.string(),
    }),
  )
  .output(QueryExemplarsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryExemplars = os
  .route({
    method: 'POST',
    path: '/query_exemplars',
    tags: ['query'],
    summary: 'Query exemplars',
    successDescription: 'Exemplars query completed successfully.',
  })
  .output(QueryExemplarsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
