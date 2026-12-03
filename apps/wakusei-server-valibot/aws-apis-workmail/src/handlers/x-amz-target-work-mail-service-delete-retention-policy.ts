import { os } from '@orpc/server'
import {
  DeleteRetentionPolicyRequestSchema,
  DeleteRetentionPolicyResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDeleteRetentionPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteRetentionPolicy',
    description: 'Deletes the specified retention policy from the specified organization.',
    successDescription: 'Success',
  })
  .input(DeleteRetentionPolicyRequestSchema)
  .output(DeleteRetentionPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
