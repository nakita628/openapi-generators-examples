import { os } from '@orpc/server'
import { CreatePullRequestInputSchema, CreatePullRequestOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413CreatePullRequest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequest',
    description: 'Creates a pull request in the specified repository.',
    successDescription: 'Success',
  })
  .input(CreatePullRequestInputSchema)
  .output(CreatePullRequestOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
