import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListWorldExportJobsResponseSchema } from '../components'

export const postListWorldExportJobs = os
  .route({
    method: 'POST',
    path: '/listWorldExportJobs',
    description: 'Lists world export jobs.',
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
            'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
          ),
        ),
      ),
    }),
  )
  .output(ListWorldExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
