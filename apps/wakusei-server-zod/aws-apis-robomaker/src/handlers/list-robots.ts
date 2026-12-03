import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListRobotsResponseSchema } from '../components'

export const postListRobots = os
  .route({
    method: 'POST',
    path: '/listRobots',
    description:
      '<p>Returns a list of robots. You can optionally provide filters to retrieve specific robots.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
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
            '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Registered</code> or the status <code>Available</code>.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(ListRobotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
