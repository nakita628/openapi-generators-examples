import { os } from '@orpc/server'
import {
  PostCommentForComparedCommitInputSchema,
  PostCommentForComparedCommitOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413PostCommentForComparedCommit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit',
    description: 'Posts a comment on the comparison between two commits.',
    successDescription: 'Success',
  })
  .input(PostCommentForComparedCommitInputSchema)
  .output(PostCommentForComparedCommitOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
