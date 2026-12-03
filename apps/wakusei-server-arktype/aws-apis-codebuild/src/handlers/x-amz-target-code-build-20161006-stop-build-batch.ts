import { os } from '@orpc/server'
import { StopBuildBatchInputSchema, StopBuildBatchOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006StopBuildBatch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.StopBuildBatch',
    description: 'Stops a running batch build.',
    successDescription: 'Success',
  })
  .input(StopBuildBatchInputSchema)
  .output(StopBuildBatchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
