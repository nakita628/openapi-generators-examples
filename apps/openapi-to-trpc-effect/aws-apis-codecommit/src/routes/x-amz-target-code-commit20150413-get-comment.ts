import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCommentInputSchema, GetCommentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentRouter = t.router({
  postXAmzTargetCodeCommit20150413GetComment: t.procedure
    .input(Schema.toStandardSchemaV1(GetCommentInputSchema))
    .output(Schema.toStandardSchemaV1(GetCommentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
