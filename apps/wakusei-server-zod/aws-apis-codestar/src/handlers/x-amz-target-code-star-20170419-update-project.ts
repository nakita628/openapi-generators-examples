import { os } from '@orpc/server'
import { UpdateProjectRequestSchema, UpdateProjectResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419UpdateProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.UpdateProject',
    description: 'Updates a project in AWS CodeStar.',
    successDescription: 'Success',
  })
  .input(UpdateProjectRequestSchema)
  .output(UpdateProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
