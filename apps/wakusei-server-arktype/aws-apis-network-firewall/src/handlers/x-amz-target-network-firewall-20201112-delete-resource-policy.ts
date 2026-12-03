import { os } from '@orpc/server'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112DeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy',
    description:
      'Deletes a resource policy that you created in a <a>PutResourcePolicy</a> request. ',
    successDescription: 'Success',
  })
  .input(DeleteResourcePolicyRequestSchema)
  .output(DeleteResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
