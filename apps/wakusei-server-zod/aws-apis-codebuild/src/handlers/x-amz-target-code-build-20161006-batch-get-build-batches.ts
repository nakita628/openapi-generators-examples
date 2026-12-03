import { os } from '@orpc/server'
import { BatchGetBuildBatchesInputSchema, BatchGetBuildBatchesOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006BatchGetBuildBatches = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetBuildBatches',
    description: 'Retrieves information about one or more batch builds.',
    successDescription: 'Success',
  })
  .input(BatchGetBuildBatchesInputSchema)
  .output(BatchGetBuildBatchesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
