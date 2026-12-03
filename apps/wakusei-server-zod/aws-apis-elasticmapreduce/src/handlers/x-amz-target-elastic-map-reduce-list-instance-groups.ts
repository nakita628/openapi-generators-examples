import { os } from '@orpc/server'
import * as z from 'zod'
import { ClusterIdSchema, ListInstanceGroupsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListInstanceGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
    description: 'Provides all available details about the instance groups in a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Marker: z.string().exactOptional(),
      ClusterId: z.intersection(
        ClusterIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the cluster for which to list the instance groups.',
          }),
      ),
    }),
  )
  .output(ListInstanceGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
