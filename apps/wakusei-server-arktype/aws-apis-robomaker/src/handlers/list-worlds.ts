import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, ListWorldsResponseSchema } from '../components'

export const postListWorlds = os
  .route({
    method: 'POST',
    path: '/listWorlds',
    description: 'Lists worlds.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(type(FilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe('Optional filters to limit results. You can use <code>status</code>.'),
    }),
  )
  .output(ListWorldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
