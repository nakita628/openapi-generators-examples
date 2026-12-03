import { os } from '@orpc/server'
import { GetMergeCommitInputSchema, GetMergeCommitOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetMergeCommit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetMergeCommit',
    description: 'Returns information about a specified merge commit.',
    successDescription: 'Success',
  })
  .input(GetMergeCommitInputSchema)
  .output(GetMergeCommitOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
