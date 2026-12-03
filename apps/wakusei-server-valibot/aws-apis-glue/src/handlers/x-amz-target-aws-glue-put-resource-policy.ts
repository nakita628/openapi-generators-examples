import { os } from '@orpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

export const postXAmzTargetAWSGluePutResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.PutResourcePolicy',
    description: 'Sets the Data Catalog resource policy for access control.',
    successDescription: 'Success',
  })
  .input(PutResourcePolicyRequestSchema)
  .output(PutResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
