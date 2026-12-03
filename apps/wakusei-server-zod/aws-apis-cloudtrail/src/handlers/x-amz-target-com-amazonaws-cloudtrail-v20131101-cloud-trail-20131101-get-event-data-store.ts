import { os } from '@orpc/server'
import { GetEventDataStoreRequestSchema, GetEventDataStoreResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventDataStore = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetEventDataStore',
    description:
      'Returns information about an event data store specified as either an ARN or the ID portion of the ARN.',
    successDescription: 'Success',
  })
  .input(GetEventDataStoreRequestSchema)
  .output(GetEventDataStoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
