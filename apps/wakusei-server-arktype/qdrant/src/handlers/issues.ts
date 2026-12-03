import { os } from '@orpc/server'
import { type } from 'arktype'
import { UsageSchema } from '../components'

export const getIssues = os
  .route({
    method: 'GET',
    path: '/issues',
    tags: ['Beta'],
    summary: 'Get issues',
    description: 'Get a report of performance issues and configuration suggestions',
    successDescription: 'Successful response',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssues = os
  .route({
    method: 'DELETE',
    path: '/issues',
    tags: ['Beta'],
    summary: 'Clear issues',
    description: 'Removes all issues reported so far',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
