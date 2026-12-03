import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetTopicsResponseSchema, NotificationSeveritySchema } from '../components'

export const getTopics = os
  .route({
    method: 'GET',
    path: '/topics',
    description: 'List notification topics that the user has received notifications on.',
    successDescription: 'The list of topics.',
  })
  .input(
    type({
      'search?': type('string'),
      'read?': type("'true' | 'false'"),
      'saved?': type("'true' | 'false'"),
      'createdAfter?': type('string'),
      'minimumSeverity?': NotificationSeveritySchema,
    }),
  )
  .output(GetTopicsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
