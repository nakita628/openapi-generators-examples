import { os } from '@orpc/server'
import { DeleteResourcePolicyRequestSchema } from '../components'

export const postXAmzTargetLogs20140328DeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteResourcePolicy',
    description:
      'Deletes a resource policy from this account. This revokes the access of the identities in that policy to put log events to this account.',
    successDescription: 'Success',
  })
  .input(DeleteResourcePolicyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
