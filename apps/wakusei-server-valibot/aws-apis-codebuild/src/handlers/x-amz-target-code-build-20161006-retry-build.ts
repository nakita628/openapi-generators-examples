import { os } from '@orpc/server'
import { RetryBuildInputSchema, RetryBuildOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006RetryBuild = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.RetryBuild',
    description: 'Restarts a build.',
    successDescription: 'Success',
  })
  .input(RetryBuildInputSchema)
  .output(RetryBuildOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
