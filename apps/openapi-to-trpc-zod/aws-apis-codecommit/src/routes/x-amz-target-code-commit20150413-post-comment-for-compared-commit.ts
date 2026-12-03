import { initTRPC, TRPCError } from '@trpc/server'
import {
  PostCommentForComparedCommitInputSchema,
  PostCommentForComparedCommitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PostCommentForComparedCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413PostCommentForComparedCommit: t.procedure
    .input(PostCommentForComparedCommitInputSchema)
    .output(PostCommentForComparedCommitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
