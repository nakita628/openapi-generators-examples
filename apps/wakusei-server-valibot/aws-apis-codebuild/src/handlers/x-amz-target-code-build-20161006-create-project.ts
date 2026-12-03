import { os } from '@orpc/server'
import { CreateProjectInputSchema, CreateProjectOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006CreateProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.CreateProject',
    description: 'Creates a build project.',
    successDescription: 'Success',
  })
  .input(CreateProjectInputSchema)
  .output(CreateProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
