import { os } from '@orpc/server'
import { GetBranchInputSchema, GetBranchOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetBranch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetBranch',
    description:
      'Returns information about a repository branch, including its name and the last commit ID.',
    successDescription: 'Success',
  })
  .input(GetBranchInputSchema)
  .output(GetBranchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
