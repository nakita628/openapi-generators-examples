import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCommentContentInputSchema, DeleteCommentContentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteCommentContentRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteCommentContent: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCommentContentInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteCommentContentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
