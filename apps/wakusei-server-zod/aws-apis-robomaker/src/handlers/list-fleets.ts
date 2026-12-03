import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListFleetsResponseSchema } from '../components'

export const postListFleets = os
  .route({
    method: 'POST',
    path: '/listFleets',
    description:
      '<p>Returns a list of fleets. You can optionally provide filters to retrieve specific fleets.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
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
            '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(ListFleetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
