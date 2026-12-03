import { os } from '@orpc/server'
import { RetryBuildBatchInputSchema, RetryBuildBatchOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006RetryBuildBatch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.RetryBuildBatch',
    description:
      'Restarts a failed batch build. Only batch builds that have failed can be retried.',
    successDescription: 'Success',
  })
  .input(RetryBuildBatchInputSchema)
  .output(RetryBuildBatchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
