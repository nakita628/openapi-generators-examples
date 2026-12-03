import { os } from '@orpc/server'
import { StartLoggingRequestSchema, StartLoggingResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartLogging = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartLogging',
    description:
      'Starts the recording of Amazon Web Services API calls and log file delivery for a trail. For a trail that is enabled in all regions, this operation must be called from the region in which the trail was created. This operation cannot be called on the shadow trails (replicated trails in other regions) of a trail that is enabled in all regions.',
    successDescription: 'Success',
  })
  .input(StartLoggingRequestSchema)
  .output(StartLoggingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
