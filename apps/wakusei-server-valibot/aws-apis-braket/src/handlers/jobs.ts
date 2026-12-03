import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchJobsFilterSchema, SearchJobsResponseSchema } from '../components'

export const postJobs = os
  .route({
    method: 'POST',
    path: '/jobs',
    description: 'Searches for Amazon Braket jobs that match the specified filter values.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.pipe(
        v.pipe(v.array(SearchJobsFilterSchema), v.minLength(0), v.maxLength(10)),
        v.description('The filter values to use when searching for a job.'),
      ),
    }),
  )
  .output(SearchJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
