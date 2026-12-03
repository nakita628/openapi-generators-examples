import { os } from '@orpc/server'
import { UpdateUploadRequestSchema, UpdateUploadResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623UpdateUpload = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateUpload',
    description: 'Updates an uploaded test spec.',
    successDescription: 'Success',
  })
  .input(UpdateUploadRequestSchema)
  .output(UpdateUploadResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
