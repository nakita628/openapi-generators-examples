import { os } from '@orpc/server'
import {
  UpdatePullRequestTitleInputSchema,
  UpdatePullRequestTitleOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413UpdatePullRequestTitle = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle',
    description: 'Replaces the title of a pull request.',
    successDescription: 'Success',
  })
  .input(UpdatePullRequestTitleInputSchema)
  .output(UpdatePullRequestTitleOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
