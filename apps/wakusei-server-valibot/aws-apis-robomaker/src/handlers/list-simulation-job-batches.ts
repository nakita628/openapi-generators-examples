import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.length(1)),
          v.description('Optional filters to limit results.'),
        ),
      ),
    }),
  )
  .output(ListSimulationJobBatchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
