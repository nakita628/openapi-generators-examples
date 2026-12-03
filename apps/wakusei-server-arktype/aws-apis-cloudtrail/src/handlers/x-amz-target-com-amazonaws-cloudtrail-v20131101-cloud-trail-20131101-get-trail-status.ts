import { os } from '@orpc/server'
import { GetTrailStatusRequestSchema, GetTrailStatusResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrailStatus',
    description:
      'Returns a JSON-formatted list of information about the specified trail. Fields include information on delivery errors, Amazon SNS and Amazon S3 errors, and start and stop logging times for each trail. This operation returns trail status from a single region. To return trail status from all regions, you must call the operation on each region.',
    successDescription: 'Success',
  })
  .input(GetTrailStatusRequestSchema)
  .output(GetTrailStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
