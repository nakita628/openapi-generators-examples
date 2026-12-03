import { os } from '@orpc/server'
import { UpdateProjectRequestSchema, UpdateProjectResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623UpdateProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateProject',
    description: 'Modifies the specified project name, given the project ARN and a new name.',
    successDescription: 'Success',
  })
  .input(UpdateProjectRequestSchema)
  .output(UpdateProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
