import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutCommentReactionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PutCommentReactionRouter = t.router({
  postXAmzTargetCodeCommit20150413PutCommentReaction: t.procedure
    .input(Schema.toStandardSchemaV1(PutCommentReactionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
