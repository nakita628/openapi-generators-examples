import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, CommentIdSchema, GetCommentReactionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentReactionsRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommentReactions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
