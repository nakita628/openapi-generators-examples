import { os } from '@orpc/server'
import { GetTrailRequestSchema, GetTrailResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrail',
    description: 'Returns settings information for a specified trail.',
    successDescription: 'Success',
  })
  .input(GetTrailRequestSchema)
  .output(GetTrailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
