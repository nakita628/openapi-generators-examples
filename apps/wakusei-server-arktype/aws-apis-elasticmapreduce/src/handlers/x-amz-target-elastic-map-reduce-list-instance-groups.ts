import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClusterIdSchema, ListInstanceGroupsOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListInstanceGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
    description: 'Provides all available details about the instance groups in a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Marker?': type('string'),
      ClusterId: type(ClusterIdSchema).and(
        type('unknown').describe(
          'The identifier of the cluster for which to list the instance groups.',
        ),
      ),
    }),
  )
  .output(ListInstanceGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
