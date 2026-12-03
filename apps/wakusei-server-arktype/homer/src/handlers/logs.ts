import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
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
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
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
