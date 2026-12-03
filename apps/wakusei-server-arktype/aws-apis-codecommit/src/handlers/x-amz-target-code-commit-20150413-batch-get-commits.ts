import { os } from '@orpc/server'
import { BatchGetCommitsInputSchema, BatchGetCommitsOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413BatchGetCommits = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.BatchGetCommits',
    description: 'Returns information about the contents of one or more commits in a repository.',
    successDescription: 'Success',
  })
  .input(BatchGetCommitsInputSchema)
  .output(BatchGetCommitsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
