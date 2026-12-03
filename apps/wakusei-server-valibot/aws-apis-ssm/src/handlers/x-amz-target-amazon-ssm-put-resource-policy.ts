import { os } from '@orpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

export const postXAmzTargetAmazonSSMPutResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.PutResourcePolicy',
    description:
      'Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
    successDescription: 'Success',
  })
  .input(PutResourcePolicyRequestSchema)
  .output(PutResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
