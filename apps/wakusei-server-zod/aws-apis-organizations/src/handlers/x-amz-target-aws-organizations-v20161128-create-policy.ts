import { os } from '@orpc/server'
import { CreatePolicyRequestSchema, CreatePolicyResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128CreatePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy',
    description:
      '<p>Creates a policy of a specified type that you can attach to a root, an organizational unit (OU), or an individual Amazon Web Services account.</p> <p>For more information about policies and their use, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies.html">Managing Organization Policies</a>.</p> <p>If the request includes tags, then the requester must have the <code>organizations:TagResource</code> permission.</p> <p>This operation can be called only from the organization\'s management account.</p>',
    successDescription: 'Success',
  })
  .input(CreatePolicyRequestSchema)
  .output(CreatePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
