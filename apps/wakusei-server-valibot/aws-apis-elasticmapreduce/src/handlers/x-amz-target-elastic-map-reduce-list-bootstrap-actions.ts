import { os } from '@orpc/server'
import * as v from 'valibot'
import { ClusterIdSchema, ListBootstrapActionsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListBootstrapActions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
    description: 'Provides information about the bootstrap actions associated with a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Marker: v.optional(v.string()),
      ClusterId: v.intersect([
        ClusterIdSchema,
        v.pipe(v.any(), v.description('The cluster identifier for the bootstrap actions to list.')),
      ]),
    }),
  )
  .output(ListBootstrapActionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
