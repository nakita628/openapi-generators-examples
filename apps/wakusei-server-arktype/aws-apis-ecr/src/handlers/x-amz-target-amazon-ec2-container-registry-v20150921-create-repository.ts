import { os } from '@orpc/server'
import { CreateRepositoryRequestSchema, CreateRepositoryResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreateRepository',
    description:
      'Creates a repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Repositories.html">Amazon ECR repositories</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    successDescription: 'Success',
  })
  .input(CreateRepositoryRequestSchema)
  .output(CreateRepositoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
