import { os } from '@orpc/server'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DeleteResourcePolicy',
    description: 'Deletes a resource-based policy that is attached to a custom model.',
    successDescription: 'Success',
  })
  .input(DeleteResourcePolicyRequestSchema)
  .output(DeleteResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
