import { os } from '@orpc/server'
import { PostCommentReplyInputSchema, PostCommentReplyOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413PostCommentReply = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.PostCommentReply',
    description:
      'Posts a comment in reply to an existing comment on a comparison between commits or a pull request.',
    successDescription: 'Success',
  })
  .input(PostCommentReplyInputSchema)
  .output(PostCommentReplyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
