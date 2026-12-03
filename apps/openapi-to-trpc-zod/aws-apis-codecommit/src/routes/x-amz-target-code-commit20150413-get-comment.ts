import { initTRPC, TRPCError } from '@trpc/server'
import { GetCommentInputSchema, GetCommentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentRouter = t.router({
  postXAmzTargetCodeCommit20150413GetComment: t.procedure
    .input(GetCommentInputSchema)
    .output(GetCommentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
