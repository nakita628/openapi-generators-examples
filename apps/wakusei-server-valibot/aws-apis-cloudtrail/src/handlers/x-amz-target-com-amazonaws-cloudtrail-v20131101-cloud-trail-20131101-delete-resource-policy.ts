import { os } from '@orpc/server'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteResourcePolicy =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteResourcePolicy',
      description: ' Deletes the resource-based policy attached to the CloudTrail channel. ',
      successDescription: 'Success',
    })
    .input(DeleteResourcePolicyRequestSchema)
    .output(DeleteResourcePolicyResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
