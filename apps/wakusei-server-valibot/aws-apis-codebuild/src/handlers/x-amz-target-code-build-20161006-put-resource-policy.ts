import { os } from '@orpc/server'
import { PutResourcePolicyInputSchema, PutResourcePolicyOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006PutResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.PutResourcePolicy',
    description:
      ' Stores a resource policy for the ARN of a <code>Project</code> or <code>ReportGroup</code> object. ',
    successDescription: 'Success',
  })
  .input(PutResourcePolicyInputSchema)
  .output(PutResourcePolicyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
