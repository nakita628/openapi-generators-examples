import { os } from '@orpc/server'
import { DeleteResourcePolicyInputSchema, DeleteResourcePolicyOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006DeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DeleteResourcePolicy',
    description: ' Deletes a resource policy that is identified by its resource ARN. ',
    successDescription: 'Success',
  })
  .input(DeleteResourcePolicyInputSchema)
  .output(DeleteResourcePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
