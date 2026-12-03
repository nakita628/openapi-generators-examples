import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCommentContentInputSchema, DeleteCommentContentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteCommentContentRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteCommentContent: t.procedure
    .input(DeleteCommentContentInputSchema)
    .output(DeleteCommentContentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
