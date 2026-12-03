import { os } from '@orpc/server'
import { GetResourcePolicyInputSchema, GetResourcePolicyOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006GetResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.GetResourcePolicy',
    description: ' Gets a resource policy that is identified by its resource ARN. ',
    successDescription: 'Success',
  })
  .input(GetResourcePolicyInputSchema)
  .output(GetResourcePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
