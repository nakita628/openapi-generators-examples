import { os } from '@orpc/server'
import {
  CreateEventDataStoreRequestSchema,
  CreateEventDataStoreResponseSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStore =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateEventDataStore',
      description: 'Creates a new event data store.',
      successDescription: 'Success',
    })
    .input(CreateEventDataStoreRequestSchema)
    .output(CreateEventDataStoreResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
