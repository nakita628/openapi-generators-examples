import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Marker?': type('string'),
      ClusterId: type(ClusterIdSchema).and(
        type('unknown').describe('The unique identifier of the cluster.'),
      ),
    }),
  )
  .output(ListInstanceFleetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
