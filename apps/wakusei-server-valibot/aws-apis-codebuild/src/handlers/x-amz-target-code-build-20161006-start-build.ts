import { os } from '@orpc/server'
import { StartBuildInputSchema, StartBuildOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006StartBuild = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.StartBuild',
    description: 'Starts running a build.',
    successDescription: 'Success',
  })
  .input(StartBuildInputSchema)
  .output(StartBuildOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
