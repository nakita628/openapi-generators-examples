import { os } from '@orpc/server'
import { PutContainerPolicyInputSchema, PutContainerPolicyOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901PutContainerPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.PutContainerPolicy',
    description:
      '<p>Creates an access policy for the specified container to restrict the users and clients that can access it. For information about the data that is included in an access policy, see the <a href="https://aws.amazon.com/documentation/iam/">AWS Identity and Access Management User Guide</a>.</p> <p>For this release of the REST API, you can create only one policy for a container. If you enter <code>PutContainerPolicy</code> twice, the second command modifies the existing policy. </p>',
    successDescription: 'Success',
  })
  .input(PutContainerPolicyInputSchema)
  .output(PutContainerPolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
