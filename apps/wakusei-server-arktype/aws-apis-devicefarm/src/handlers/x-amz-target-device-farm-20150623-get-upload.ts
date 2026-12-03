import { os } from '@orpc/server'
import { GetUploadRequestSchema, GetUploadResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetUpload = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetUpload',
    description: 'Gets information about an upload.',
    successDescription: 'Success',
  })
  .input(GetUploadRequestSchema)
  .output(GetUploadResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
