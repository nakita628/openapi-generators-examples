import { os } from '@orpc/server'
import { DeleteProjectInputSchema, DeleteProjectOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006DeleteProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DeleteProject',
    description:
      ' Deletes a build project. When you delete a project, its builds are not deleted. ',
    successDescription: 'Success',
  })
  .input(DeleteProjectInputSchema)
  .output(DeleteProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
