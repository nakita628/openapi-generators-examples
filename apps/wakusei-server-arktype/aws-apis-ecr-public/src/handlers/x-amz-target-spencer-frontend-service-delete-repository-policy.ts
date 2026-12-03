import { os } from '@orpc/server'
import {
  DeleteRepositoryPolicyRequestSchema,
  DeleteRepositoryPolicyResponseSchema,
} from '../components'

export const postXAmzTargetSpencerFrontendServiceDeleteRepositoryPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy',
    description: "Deletes the repository policy that's associated with the specified repository.",
    successDescription: 'Success',
  })
  .input(DeleteRepositoryPolicyRequestSchema)
  .output(DeleteRepositoryPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
