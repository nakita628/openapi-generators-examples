import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LokiLabelsResponseSchema,
  LokiQueryResponseSchema,
  LokiQuerySchema,
  LokiValuesResponseSchema,
} from '../components'

export const getLogsLokiLabels = os
  .route({
    method: 'GET',
    path: '/logs/loki/labels',
    tags: ['Logs'],
    summary: 'Loki labels',
    successDescription: 'Labels',
  })
  .input(
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(LokiLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsLokiValues = os
  .route({
    method: 'GET',
    path: '/logs/loki/values',
    tags: ['Logs'],
    summary: 'Loki values',
    successDescription: 'Values',
  })
  .input(
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(LokiValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogsLokiQuery = os
  .route({
    method: 'POST',
    path: '/logs/loki/query',
    tags: ['Logs'],
    summary: 'Loki query',
    successDescription: 'Response',
  })
  .input(LokiQuerySchema)
  .output(LokiQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
