import { os } from '@orpc/server'
import { CancelQueryRequestSchema, CancelQueryResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CancelQuery',
    description:
      'Cancels a query if the query is not in a terminated state, such as <code>CANCELLED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>FINISHED</code>. You must specify an ARN value for <code>EventDataStore</code>. The ID of the query that you want to cancel is also required. When you run <code>CancelQuery</code>, the query status might show as <code>CANCELLED</code> even if the operation is not yet finished.',
    successDescription: 'Success',
  })
  .input(CancelQueryRequestSchema)
  .output(CancelQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
