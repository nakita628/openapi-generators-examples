import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessagingProfileHighLevelMetricsSchema, PaginationMetaSchema } from '../components'

export const getMessagingProfileMetrics = os
  .route({
    method: 'GET',
    path: '/messaging_profile_metrics',
    tags: ['Messaging Profiles'],
    summary: 'List messaging profile metrics',
    successDescription: 'Successful response with a list of messaging profile metrics.',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'id?': type('string.uuid'),
      'time_frame?': type("'1h' | '3h' | '24h' | '3d' | '7d' | '30d'"),
    }),
  )
  .output(
    type({
      'data?': type(MessagingProfileHighLevelMetricsSchema).array(),
      'meta?': PaginationMetaSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
