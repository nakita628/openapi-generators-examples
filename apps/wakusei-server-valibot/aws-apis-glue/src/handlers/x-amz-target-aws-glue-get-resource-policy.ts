import { os } from '@orpc/server'
import { GetResourcePolicyRequestSchema, GetResourcePolicyResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetResourcePolicy',
    description: 'Retrieves a specified resource policy.',
    successDescription: 'Success',
  })
  .input(GetResourcePolicyRequestSchema)
  .output(GetResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
