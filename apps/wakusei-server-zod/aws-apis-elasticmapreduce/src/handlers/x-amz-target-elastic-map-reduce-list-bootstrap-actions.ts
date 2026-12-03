import { os } from '@orpc/server'
import * as z from 'zod'
import { ClusterIdSchema, ListBootstrapActionsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListBootstrapActions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
    description: 'Provides information about the bootstrap actions associated with a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Marker: z.string().exactOptional(),
      ClusterId: z.intersection(
        ClusterIdSchema,
        z.any().meta({ description: 'The cluster identifier for the bootstrap actions to list.' }),
      ),
    }),
  )
  .output(ListBootstrapActionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
