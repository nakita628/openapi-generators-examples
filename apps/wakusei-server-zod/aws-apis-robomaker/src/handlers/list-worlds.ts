import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListWorldsResponseSchema } from '../components'

export const postListWorlds = os
  .route({
    method: 'POST',
    path: '/listWorlds',
    description: 'Lists worlds.',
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
          description: 'Optional filters to limit results. You can use <code>status</code>.',
        })
        .exactOptional(),
    }),
  )
  .output(ListWorldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
