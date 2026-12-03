import { os } from '@orpc/server'
import { DeleteRepositoryRequestSchema, DeleteRepositoryResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepository',
    description:
      'Deletes a repository. If the repository contains images, you must either delete all images in the repository or use the <code>force</code> option to delete the repository.',
    successDescription: 'Success',
  })
  .input(DeleteRepositoryRequestSchema)
  .output(DeleteRepositoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
