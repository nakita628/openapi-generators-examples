import { os } from '@orpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128PutResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy',
    description:
      "<p>Creates or updates a resource policy.</p> <p>You can only call this operation from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .input(PutResourcePolicyRequestSchema)
  .output(PutResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
