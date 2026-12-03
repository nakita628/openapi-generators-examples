import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, CommentIdSchema, GetCommentReactionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentReactionsRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommentReactions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
