import { os } from '@orpc/server'
import { DeleteContainerPolicyInputSchema, DeleteContainerPolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901DeleteContainerPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy',
    description: 'Deletes the access policy that is associated with the specified container.',
    successDescription: 'Success',
  })
  .input(DeleteContainerPolicyInputSchema)
  .output(DeleteContainerPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
