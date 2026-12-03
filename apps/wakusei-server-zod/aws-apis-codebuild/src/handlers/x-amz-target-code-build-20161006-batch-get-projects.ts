import { os } from '@orpc/server'
import { BatchGetProjectsInputSchema, BatchGetProjectsOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006BatchGetProjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetProjects',
    description: 'Gets information about one or more build projects.',
    successDescription: 'Success',
  })
  .input(BatchGetProjectsInputSchema)
  .output(BatchGetProjectsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
