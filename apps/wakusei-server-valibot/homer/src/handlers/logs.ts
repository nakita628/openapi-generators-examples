import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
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
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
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
