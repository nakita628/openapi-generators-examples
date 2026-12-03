import { os } from '@orpc/server'
import { SetRepositoryPolicyRequestSchema, SetRepositoryPolicyResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceSetRepositoryPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy',
    description:
      'Applies a repository policy to the specified public repository to control access permissions. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html">Amazon ECR Repository Policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    successDescription: 'Success',
  })
  .input(SetRepositoryPolicyRequestSchema)
  .output(SetRepositoryPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
