import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListWorldsResponseSchema } from '../components'

export const postListWorlds = os
  .route({
    method: 'POST',
    path: '/listWorlds',
    description: 'Lists worlds.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.length(1)),
          v.description('Optional filters to limit results. You can use <code>status</code>.'),
        ),
      ),
    }),
  )
  .output(ListWorldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
