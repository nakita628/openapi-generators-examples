import { os } from '@orpc/server'
import { DeleteDataProtectionPolicyRequestSchema } from '../components'

export const postXAmzTargetLogs20140328DeleteDataProtectionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy',
    description:
      '<p>Deletes the data protection policy from the specified log group. </p> <p>For more information about data protection policies, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDataProtectionPolicy.html">PutDataProtectionPolicy</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDataProtectionPolicyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
