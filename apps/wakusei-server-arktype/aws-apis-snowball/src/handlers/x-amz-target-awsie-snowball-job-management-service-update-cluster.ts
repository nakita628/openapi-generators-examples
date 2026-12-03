import { os } from '@orpc/server'
import { UpdateClusterRequestSchema, UpdateClusterResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
    description:
      "While a cluster's <code>ClusterState</code> value is in the <code>AwaitingQuorum</code> state, you can update some of the information associated with a cluster. Once the cluster changes to a different job state, usually 60 minutes after the cluster being created, this action is no longer available.",
    successDescription: 'Success',
  })
  .input(UpdateClusterRequestSchema)
  .output(UpdateClusterResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
