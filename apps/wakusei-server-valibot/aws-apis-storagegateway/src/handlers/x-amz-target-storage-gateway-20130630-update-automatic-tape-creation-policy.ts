import { os } from '@orpc/server'
import {
  UpdateAutomaticTapeCreationPolicyInputSchema,
  UpdateAutomaticTapeCreationPolicyOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
    description:
      '<p>Updates the automatic tape creation policy of a gateway. Use this to update the policy with a new set of automatic tape creation rules. This is only supported for tape gateways.</p> <p>By default, there is no automatic tape creation policy.</p> <note> <p>A gateway can have only one automatic tape creation policy.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateAutomaticTapeCreationPolicyInputSchema)
  .output(UpdateAutomaticTapeCreationPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
