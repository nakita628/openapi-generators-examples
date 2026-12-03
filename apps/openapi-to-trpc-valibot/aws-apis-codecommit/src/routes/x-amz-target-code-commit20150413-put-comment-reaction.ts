import { initTRPC, TRPCError } from '@trpc/server'
import { PutCommentReactionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PutCommentReactionRouter = t.router({
  postXAmzTargetCodeCommit20150413PutCommentReaction: t.procedure
    .input(PutCommentReactionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
