import { os } from '@orpc/server'
import {
  RestoreEventDataStoreRequestSchema,
  RestoreEventDataStoreResponseSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RestoreEventDataStore =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RestoreEventDataStore',
      description:
        'Restores a deleted event data store specified by <code>EventDataStore</code>, which accepts an event data store ARN. You can only restore a deleted event data store within the seven-day wait period after deletion. Restoring an event data store can take several minutes, depending on the size of the event data store.',
      successDescription: 'Success',
    })
    .input(RestoreEventDataStoreRequestSchema)
    .output(RestoreEventDataStoreResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
