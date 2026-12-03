import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListSimulationJobBatchesResponseSchema } from '../components'

export const postListSimulationJobBatches = os
  .route({
    method: 'POST',
    path: '/listSimulationJobBatches',
    description:
      'Returns a list simulation job batches. You can optionally provide filters to retrieve specific simulation batch jobs. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .array(FilterSchema)
        .length(1)
        .meta({ description: 'Optional filters to limit results.' })
        .exactOptional(),
    }),
  )
  .output(ListSimulationJobBatchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
