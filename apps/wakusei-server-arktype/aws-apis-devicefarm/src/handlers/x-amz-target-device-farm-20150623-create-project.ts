import { os } from '@orpc/server'
import { CreateProjectRequestSchema, CreateProjectResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623CreateProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.CreateProject',
    description: 'Creates a project.',
    successDescription: 'Success',
  })
  .input(CreateProjectRequestSchema)
  .output(CreateProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
