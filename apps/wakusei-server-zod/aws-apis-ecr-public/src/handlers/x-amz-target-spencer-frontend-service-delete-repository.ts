import { os } from '@orpc/server'
import { DeleteRepositoryRequestSchema, DeleteRepositoryResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceDeleteRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.DeleteRepository',
    description:
      'Deletes a repository in a public registry. If the repository contains images, you must either manually delete all images in the repository or use the <code>force</code> option. This option deletes all images on your behalf before deleting the repository.',
    successDescription: 'Success',
  })
  .input(DeleteRepositoryRequestSchema)
  .output(DeleteRepositoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
