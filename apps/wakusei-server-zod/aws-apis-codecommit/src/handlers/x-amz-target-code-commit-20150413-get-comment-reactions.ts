import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      commentId: z.intersection(
        CommentIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the comment for which you want to get reactions information.',
          }),
      ),
      reactionUserArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetCommentReactionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
