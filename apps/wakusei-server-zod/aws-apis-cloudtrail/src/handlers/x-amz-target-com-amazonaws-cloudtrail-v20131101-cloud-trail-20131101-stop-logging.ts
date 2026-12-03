import { os } from '@orpc/server'
import { StopLoggingRequestSchema, StopLoggingResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLogging = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopLogging',
    description:
      'Suspends the recording of Amazon Web Services API calls and log file delivery for the specified trail. Under most circumstances, there is no need to use this action. You can update a trail without stopping it first. This action is the only way to stop recording. For a trail enabled in all regions, this operation must be called from the region in which the trail was created, or an <code>InvalidHomeRegionException</code> will occur. This operation cannot be called on the shadow trails (replicated trails in other regions) of a trail enabled in all regions.',
    successDescription: 'Success',
  })
  .input(StopLoggingRequestSchema)
  .output(StopLoggingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
