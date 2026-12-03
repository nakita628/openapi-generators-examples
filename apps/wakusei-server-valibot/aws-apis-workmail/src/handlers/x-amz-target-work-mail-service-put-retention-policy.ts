import { os } from '@orpc/server'
import { PutRetentionPolicyRequestSchema, PutRetentionPolicyResponseSchema } from '../components'

export const postXAmzTargetWorkMailServicePutRetentionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.PutRetentionPolicy',
    description: 'Puts a retention policy to the specified organization.',
    successDescription: 'Success',
  })
  .input(PutRetentionPolicyRequestSchema)
  .output(PutRetentionPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
