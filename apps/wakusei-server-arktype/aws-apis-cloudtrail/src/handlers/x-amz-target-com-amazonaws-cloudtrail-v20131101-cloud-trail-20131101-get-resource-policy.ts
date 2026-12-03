import { os } from '@orpc/server'
import { GetResourcePolicyRequestSchema, GetResourcePolicyResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetResourcePolicy',
    description:
      ' Retrieves the JSON text of the resource-based policy document attached to the CloudTrail channel. ',
    successDescription: 'Success',
  })
  .input(GetResourcePolicyRequestSchema)
  .output(GetResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
