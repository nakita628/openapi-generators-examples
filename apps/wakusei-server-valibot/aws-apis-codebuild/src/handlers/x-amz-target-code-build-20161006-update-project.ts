import { os } from '@orpc/server'
import { UpdateProjectInputSchema, UpdateProjectOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006UpdateProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.UpdateProject',
    description: 'Changes the settings of a build project.',
    successDescription: 'Success',
  })
  .input(UpdateProjectInputSchema)
  .output(UpdateProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
