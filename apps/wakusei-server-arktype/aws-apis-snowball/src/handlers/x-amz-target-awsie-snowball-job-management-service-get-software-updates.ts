import { os } from '@orpc/server'
import { GetSoftwareUpdatesRequestSchema, GetSoftwareUpdatesResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
    description:
      'Returns an Amazon S3 presigned URL for an update file associated with a specified <code>JobId</code>.',
    successDescription: 'Success',
  })
  .input(GetSoftwareUpdatesRequestSchema)
  .output(GetSoftwareUpdatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
