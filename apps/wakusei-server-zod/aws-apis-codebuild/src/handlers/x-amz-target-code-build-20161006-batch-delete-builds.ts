import { os } from '@orpc/server'
import { BatchDeleteBuildsInputSchema, BatchDeleteBuildsOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006BatchDeleteBuilds = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.BatchDeleteBuilds',
    description: 'Deletes one or more builds.',
    successDescription: 'Success',
  })
  .input(BatchDeleteBuildsInputSchema)
  .output(BatchDeleteBuildsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
