import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateCommentInputSchema, UpdateCommentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateCommentRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateComment: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCommentInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateCommentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
