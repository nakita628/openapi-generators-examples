import { os } from '@orpc/server'
import { CreateUploadRequestSchema, CreateUploadResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623CreateUpload = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.CreateUpload',
    description: 'Uploads an app or test scripts.',
    successDescription: 'Success',
  })
  .input(CreateUploadRequestSchema)
  .output(CreateUploadResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
