import { os } from '@orpc/server'
import { GetPermissionPolicyRequestSchema, GetPermissionPolicyResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729GetPermissionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy',
    description:
      '<p>Returns the IAM policy that is attached to the specified rule group.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
    successDescription: 'Success',
  })
  .input(GetPermissionPolicyRequestSchema)
  .output(GetPermissionPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
