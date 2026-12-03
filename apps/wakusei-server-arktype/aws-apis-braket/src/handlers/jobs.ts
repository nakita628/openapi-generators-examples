import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchJobsFilterSchema, SearchJobsResponseSchema } from '../components'

export const postJobs = os
  .route({
    method: 'POST',
    path: '/jobs',
    description: 'Searches for Amazon Braket jobs that match the specified filter values.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      filters: type(type(SearchJobsFilterSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The filter values to use when searching for a job.'),
    }),
  )
  .output(SearchJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
