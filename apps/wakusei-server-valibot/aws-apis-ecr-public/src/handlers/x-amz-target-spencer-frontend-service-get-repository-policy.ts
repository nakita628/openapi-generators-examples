import { os } from '@orpc/server'
import { GetRepositoryPolicyRequestSchema, GetRepositoryPolicyResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceGetRepositoryPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy',
    description: 'Retrieves the repository policy for the specified repository.',
    successDescription: 'Success',
  })
  .input(GetRepositoryPolicyRequestSchema)
  .output(GetRepositoryPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
