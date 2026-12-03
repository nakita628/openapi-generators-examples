import { os } from '@orpc/server'
import {
  GetDefaultRetentionPolicyRequestSchema,
  GetDefaultRetentionPolicyResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceGetDefaultRetentionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy',
    description: 'Gets the default retention policy details for the specified organization.',
    successDescription: 'Success',
  })
  .input(GetDefaultRetentionPolicyRequestSchema)
  .output(GetDefaultRetentionPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
