import { os } from '@orpc/server'
import {
  ListAutomaticTapeCreationPoliciesInputSchema,
  ListAutomaticTapeCreationPoliciesOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies',
    description:
      '<p>Lists the automatic tape creation policies for a gateway. If there are no automatic tape creation policies for the gateway, it returns an empty list.</p> <p>This operation is only supported for tape gateways.</p>',
    successDescription: 'Success',
  })
  .input(ListAutomaticTapeCreationPoliciesInputSchema)
  .output(ListAutomaticTapeCreationPoliciesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
