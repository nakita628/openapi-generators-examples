import { os } from '@orpc/server'
import { CreateBranchInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413CreateBranch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.CreateBranch',
    description:
      "<p>Creates a branch in a repository and points the branch to a commit.</p> <note> <p>Calling the create branch operation does not set a repository's default branch. To do this, call the update default branch operation.</p> </note>",
    successDescription: 'Success',
  })
  .input(CreateBranchInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
