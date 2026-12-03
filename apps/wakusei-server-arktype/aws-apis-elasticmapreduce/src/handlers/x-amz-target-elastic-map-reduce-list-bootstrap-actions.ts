import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClusterIdSchema, ListBootstrapActionsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListBootstrapActions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
    description: 'Provides information about the bootstrap actions associated with a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Marker?': type('string'),
      ClusterId: type(ClusterIdSchema).and(
        type('unknown').describe('The cluster identifier for the bootstrap actions to list.'),
      ),
    }),
  )
  .output(ListBootstrapActionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
