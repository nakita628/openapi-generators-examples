import { os } from '@orpc/server'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueDeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteResourcePolicy',
    description: 'Deletes a specified policy.',
    successDescription: 'Success',
  })
  .input(DeleteResourcePolicyRequestSchema)
  .output(DeleteResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
