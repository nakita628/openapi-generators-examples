import { os } from '@orpc/server'
import { GetCommitInputSchema, GetCommitOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetCommit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetCommit',
    description:
      'Returns information about a commit, including commit message and committer information.',
    successDescription: 'Success',
  })
  .input(GetCommitInputSchema)
  .output(GetCommitOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
