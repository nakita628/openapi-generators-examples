import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClusterIdSchema, ListClusterJobsResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceListClusterJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs',
    description:
      "Returns an array of <code>JobListEntry</code> objects of the specified length. Each <code>JobListEntry</code> object is for a job in the specified cluster and contains a job's state, a job's ID, and other information.",
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ClusterId: type(ClusterIdSchema).and(
        type('unknown').describe(
          'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
        ),
      ),
    }),
  )
  .output(ListClusterJobsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
