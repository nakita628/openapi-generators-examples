import { os } from '@orpc/server'
import { DeleteLifecyclePolicyInputSchema, DeleteLifecyclePolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901DeleteLifecyclePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
    description:
      'Removes an object lifecycle policy from a container. It takes up to 20 minutes for the change to take effect.',
    successDescription: 'Success',
  })
  .input(DeleteLifecyclePolicyInputSchema)
  .output(DeleteLifecyclePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
