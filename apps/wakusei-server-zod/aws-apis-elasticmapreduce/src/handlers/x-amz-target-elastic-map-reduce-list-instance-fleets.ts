import { os } from '@orpc/server'
import * as z from 'zod'
import { ClusterIdSchema, ListInstanceFleetsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListInstanceFleets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListInstanceFleets',
    description:
      '<p>Lists all available details about the instance fleets in a cluster.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Marker: z.string().exactOptional(),
      ClusterId: z.intersection(
        ClusterIdSchema,
        z.any().meta({ description: 'The unique identifier of the cluster.' }),
      ),
    }),
  )
  .output(ListInstanceFleetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
