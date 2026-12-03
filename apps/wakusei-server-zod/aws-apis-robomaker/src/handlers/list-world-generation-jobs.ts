import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListWorldGenerationJobsResponseSchema } from '../components'

export const postListWorldGenerationJobs = os
  .route({
    method: 'POST',
    path: '/listWorldGenerationJobs',
    description: 'Lists world generator jobs.',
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
            'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
        })
        .exactOptional(),
    }),
  )
  .output(ListWorldGenerationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
