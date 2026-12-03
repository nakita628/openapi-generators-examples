import { os } from '@orpc/server'
import { DeleteBranchInputSchema, DeleteBranchOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413DeleteBranch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.DeleteBranch',
    description:
      'Deletes a branch from a repository, unless that branch is the default branch for the repository. ',
    successDescription: 'Success',
  })
  .input(DeleteBranchInputSchema)
  .output(DeleteBranchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
