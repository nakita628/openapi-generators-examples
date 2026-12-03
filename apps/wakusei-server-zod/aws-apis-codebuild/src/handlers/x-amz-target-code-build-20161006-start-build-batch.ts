import { os } from '@orpc/server'
import { StartBuildBatchInputSchema, StartBuildBatchOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006StartBuildBatch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.StartBuildBatch',
    description: 'Starts a batch build for a project.',
    successDescription: 'Success',
  })
  .input(StartBuildBatchInputSchema)
  .output(StartBuildBatchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
