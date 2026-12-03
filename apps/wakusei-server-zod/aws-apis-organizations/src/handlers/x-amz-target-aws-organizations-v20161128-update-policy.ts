import { os } from '@orpc/server'
import { UpdatePolicyRequestSchema, UpdatePolicyResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128UpdatePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy',
    description:
      "<p>Updates an existing policy with a new name, description, or content. If you don't supply any parameter, that value remains unchanged. You can't change a policy's type.</p> <p>This operation can be called only from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .input(UpdatePolicyRequestSchema)
  .output(UpdatePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
