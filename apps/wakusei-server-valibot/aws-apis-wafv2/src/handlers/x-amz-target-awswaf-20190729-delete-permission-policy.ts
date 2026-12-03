import { os } from '@orpc/server'
import {
  DeletePermissionPolicyRequestSchema,
  DeletePermissionPolicyResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729DeletePermissionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy',
    description:
      '<p>Permanently deletes an IAM policy from the specified rule group.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
    successDescription: 'Success',
  })
  .input(DeletePermissionPolicyRequestSchema)
  .output(DeletePermissionPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
