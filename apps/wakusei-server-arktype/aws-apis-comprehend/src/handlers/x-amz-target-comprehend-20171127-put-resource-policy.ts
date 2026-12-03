import { os } from '@orpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127PutResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.PutResourcePolicy',
    description:
      'Attaches a resource-based policy to a custom model. You can use this policy to authorize an entity in another Amazon Web Services account to import the custom model, which replicates it in Amazon Comprehend in their account.',
    successDescription: 'Success',
  })
  .input(PutResourcePolicyRequestSchema)
  .output(PutResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
