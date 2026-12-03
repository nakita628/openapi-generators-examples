import { os } from '@orpc/server'
import { DeletePolicyRequestSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DeletePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy',
    description:
      "<p>Deletes the specified policy from your organization. Before you perform this operation, you must first detach the policy from all organizational units (OUs), roots, and accounts.</p> <p>This operation can be called only from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .input(DeletePolicyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
