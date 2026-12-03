import { os } from '@orpc/server'
import { BatchGetBuildsInputSchema, BatchGetBuildsOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006BatchGetBuilds = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetBuilds',
    description: 'Gets information about one or more builds.',
    successDescription: 'Success',
  })
  .input(BatchGetBuildsInputSchema)
  .output(BatchGetBuildsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
