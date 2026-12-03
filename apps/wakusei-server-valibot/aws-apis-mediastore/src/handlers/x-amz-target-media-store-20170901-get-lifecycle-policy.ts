import { os } from '@orpc/server'
import { GetLifecyclePolicyInputSchema, GetLifecyclePolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901GetLifecyclePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy',
    description: 'Retrieves the object lifecycle policy that is assigned to a container.',
    successDescription: 'Success',
  })
  .input(GetLifecyclePolicyInputSchema)
  .output(GetLifecyclePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
