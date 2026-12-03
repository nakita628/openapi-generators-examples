import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(type(FilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe('Optional filters to limit results.'),
    }),
  )
  .output(ListSimulationJobBatchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
