import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, ListWorldExportJobsResponseSchema } from '../components'

export const postListWorldExportJobs = os
  .route({
    method: 'POST',
    path: '/listWorldExportJobs',
    description: 'Lists world export jobs.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(type(FilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
        ),
    }),
  )
  .output(ListWorldExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
