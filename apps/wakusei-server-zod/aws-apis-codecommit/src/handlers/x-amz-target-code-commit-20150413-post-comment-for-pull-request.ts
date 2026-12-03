import { os } from '@orpc/server'
import {
  PostCommentForPullRequestInputSchema,
  PostCommentForPullRequestOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413PostCommentForPullRequest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest',
    description: 'Posts a comment on a pull request.',
    successDescription: 'Success',
  })
  .input(PostCommentForPullRequestInputSchema)
  .output(PostCommentForPullRequestOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
