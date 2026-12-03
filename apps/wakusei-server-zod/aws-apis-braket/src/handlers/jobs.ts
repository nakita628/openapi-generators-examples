import { os } from '@orpc/server'
import * as z from 'zod'
import { SearchJobsFilterSchema, SearchJobsResponseSchema } from '../components'

export const postJobs = os
  .route({
    method: 'POST',
    path: '/jobs',
    description: 'Searches for Amazon Braket jobs that match the specified filter values.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .array(SearchJobsFilterSchema)
        .min(0)
        .max(10)
        .meta({ description: 'The filter values to use when searching for a job.' }),
    }),
  )
  .output(SearchJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
