import { os } from '@orpc/server'
import { GetUploadStatusRequestSchema, GetUploadStatusResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus',
    description: 'Gets the status of the specified upload.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(GetUploadStatusRequestSchema)
  .output(GetUploadStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
