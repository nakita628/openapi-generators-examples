import { os } from '@orpc/server'
import { DeleteProjectRequestSchema, DeleteProjectResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419DeleteProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.DeleteProject',
    description:
      'Deletes a project, including project resources. Does not delete users associated with the project, but does delete the IAM roles that allowed access to the project.',
    successDescription: 'Success',
  })
  .input(DeleteProjectRequestSchema)
  .output(DeleteProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
