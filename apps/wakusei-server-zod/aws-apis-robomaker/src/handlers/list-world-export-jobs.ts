import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListWorldExportJobsResponseSchema } from '../components'

export const postListWorldExportJobs = os
  .route({
    method: 'POST',
    path: '/listWorldExportJobs',
    description: 'Lists world export jobs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .array(FilterSchema)
        .length(1)
        .meta({
          description:
            'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
        })
        .exactOptional(),
    }),
  )
  .output(ListWorldExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
