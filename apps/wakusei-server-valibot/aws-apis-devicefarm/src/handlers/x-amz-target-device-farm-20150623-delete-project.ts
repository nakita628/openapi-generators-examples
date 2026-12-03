import { os } from '@orpc/server'
import { DeleteProjectRequestSchema, DeleteProjectResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623DeleteProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteProject',
    description:
      '<p>Deletes an AWS Device Farm project, given the project ARN.</p> <p> Deleting this resource does not stop an in-progress run.</p>',
    successDescription: 'Success',
  })
  .input(DeleteProjectRequestSchema)
  .output(DeleteProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
