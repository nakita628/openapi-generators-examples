import { os } from '@orpc/server'
import { UpdateDefaultBranchInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413UpdateDefaultBranch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch',
    description:
      '<p>Sets or changes the default branch name for the specified repository.</p> <note> <p>If you use this operation to change the default branch name to the current default branch name, a success message is returned even though the default branch did not change.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateDefaultBranchInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
