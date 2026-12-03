import { os } from '@orpc/server'
import { DeleteBuildBatchInputSchema, DeleteBuildBatchOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006DeleteBuildBatch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DeleteBuildBatch',
    description: 'Deletes a batch build.',
    successDescription: 'Success',
  })
  .input(DeleteBuildBatchInputSchema)
  .output(DeleteBuildBatchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
