import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PostCommentReplyInputSchema, PostCommentReplyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PostCommentReplyRouter = t.router({
  postXAmzTargetCodeCommit20150413PostCommentReply: t.procedure
    .input(Schema.toStandardSchemaV1(PostCommentReplyInputSchema))
    .output(Schema.toStandardSchemaV1(PostCommentReplyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
