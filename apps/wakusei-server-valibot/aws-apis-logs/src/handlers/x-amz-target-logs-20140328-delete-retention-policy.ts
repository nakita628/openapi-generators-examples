import { os } from '@orpc/server'
import { DeleteRetentionPolicyRequestSchema } from '../components'

export const postXAmzTargetLogs20140328DeleteRetentionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy',
    description:
      '<p>Deletes the specified retention policy.</p> <p>Log events do not expire if they belong to log groups without a retention policy.</p>',
    successDescription: 'Success',
  })
  .input(DeleteRetentionPolicyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
