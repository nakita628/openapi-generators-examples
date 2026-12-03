import { os } from '@orpc/server'
import {
  DeleteAutomaticTapeCreationPolicyInputSchema,
  DeleteAutomaticTapeCreationPolicyOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy',
    description:
      'Deletes the automatic tape creation policy of a gateway. If you delete this policy, new virtual tapes must be created manually. Use the Amazon Resource Name (ARN) of the gateway in your request to remove the policy.',
    successDescription: 'Success',
  })
  .input(DeleteAutomaticTapeCreationPolicyInputSchema)
  .output(DeleteAutomaticTapeCreationPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
