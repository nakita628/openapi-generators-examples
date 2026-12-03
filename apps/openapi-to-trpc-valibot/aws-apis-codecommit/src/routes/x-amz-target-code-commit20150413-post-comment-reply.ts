import { initTRPC, TRPCError } from '@trpc/server'
import { PostCommentReplyInputSchema, PostCommentReplyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PostCommentReplyRouter = t.router({
  postXAmzTargetCodeCommit20150413PostCommentReply: t.procedure
    .input(PostCommentReplyInputSchema)
    .output(PostCommentReplyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
