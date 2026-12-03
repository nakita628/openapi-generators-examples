import { os } from '@orpc/server'
import { GetContainerPolicyInputSchema, GetContainerPolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901GetContainerPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.GetContainerPolicy',
    description:
      'Retrieves the access policy for the specified container. For information about the data that is included in an access policy, see the <a href="https://aws.amazon.com/documentation/iam/">AWS Identity and Access Management User Guide</a>.',
    successDescription: 'Success',
  })
  .input(GetContainerPolicyInputSchema)
  .output(GetContainerPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
