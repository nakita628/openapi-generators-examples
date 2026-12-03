import { os } from '@orpc/server'
import { DeleteUploadRequestSchema, DeleteUploadResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623DeleteUpload = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteUpload',
    description: 'Deletes an upload given the upload ARN.',
    successDescription: 'Success',
  })
  .input(DeleteUploadRequestSchema)
  .output(DeleteUploadResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
