import { os } from '@orpc/server'
import { GetPullRequestInputSchema, GetPullRequestOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetPullRequest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetPullRequest',
    description: 'Gets information about a pull request in a specified repository.',
    successDescription: 'Success',
  })
  .input(GetPullRequestInputSchema)
  .output(GetPullRequestOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
