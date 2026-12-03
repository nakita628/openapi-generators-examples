import { os } from '@orpc/server'
import * as v from 'valibot'
import { ClusterIdSchema, ListInstanceGroupsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListInstanceGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
    description: 'Provides all available details about the instance groups in a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Marker: v.optional(v.string()),
      ClusterId: v.intersect([
        ClusterIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the cluster for which to list the instance groups.'),
        ),
      ]),
    }),
  )
  .output(ListInstanceGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
