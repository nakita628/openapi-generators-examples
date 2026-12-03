import { os } from '@orpc/server'
import { StopBuildInputSchema, StopBuildOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006StopBuild = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.StopBuild',
    description: 'Attempts to stop running a build.',
    successDescription: 'Success',
  })
  .input(StopBuildInputSchema)
  .output(StopBuildOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
