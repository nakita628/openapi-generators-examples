import { os } from '@orpc/server'
import { DeleteAccountPolicyRequestSchema } from '../components'

export const postXAmzTargetLogs20140328DeleteAccountPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteAccountPolicy',
    description:
      '<p>Deletes a CloudWatch Logs account policy.</p> <p>To use this operation, you must be signed on with the <code>logs:DeleteDataProtectionPolicy</code> and <code>logs:DeleteAccountPolicy</code> permissions.</p>',
    successDescription: 'Success',
  })
  .input(DeleteAccountPolicyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
