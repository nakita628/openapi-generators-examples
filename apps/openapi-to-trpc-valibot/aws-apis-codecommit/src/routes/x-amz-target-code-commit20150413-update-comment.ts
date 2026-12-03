import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateCommentInputSchema, UpdateCommentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateCommentRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateComment: t.procedure
    .input(UpdateCommentInputSchema)
    .output(UpdateCommentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
