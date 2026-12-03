import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, CommentIdSchema, GetCommentReactionsOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetCommentReactions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetCommentReactions',
    description:
      'Returns information about reactions to a specified comment ID. Reactions from users who have been deleted will not be included in the count.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      commentId: v.intersect([
        CommentIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the comment for which you want to get reactions information.'),
        ),
      ]),
      reactionUserArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetCommentReactionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
