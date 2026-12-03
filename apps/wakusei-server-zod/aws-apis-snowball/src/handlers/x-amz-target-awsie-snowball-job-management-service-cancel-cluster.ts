import { os } from '@orpc/server'
import { CancelClusterRequestSchema, CancelClusterResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceCancelCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
    description:
      "Cancels a cluster job. You can only cancel a cluster job while it's in the <code>AwaitingQuorum</code> status. You'll have at least an hour after creating a cluster job to cancel it.",
    successDescription: 'Success',
  })
  .input(CancelClusterRequestSchema)
  .output(CancelClusterResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
