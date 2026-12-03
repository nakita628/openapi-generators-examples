import { os } from '@orpc/server'
import { DeleteRepositoryInputSchema, DeleteRepositoryOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413DeleteRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.DeleteRepository',
    description:
      '<p>Deletes a repository. If a specified repository was already deleted, a null repository ID is returned.</p> <important> <p>Deleting a repository also deletes all associated objects and metadata. After a repository is deleted, all future push calls to the deleted repository fail.</p> </important>',
    successDescription: 'Success',
  })
  .input(DeleteRepositoryInputSchema)
  .output(DeleteRepositoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
