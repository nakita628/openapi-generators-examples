import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListWorldGenerationJobsResponseSchema } from '../components'

export const postListWorldGenerationJobs = os
  .route({
    method: 'POST',
    path: '/listWorldGenerationJobs',
    description: 'Lists world generator jobs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.length(1)),
          v.description(
            'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
          ),
        ),
      ),
    }),
  )
  .output(ListWorldGenerationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
