import { initTRPC, TRPCError } from '@trpc/server'
import { GetMergeCommitInputSchema, GetMergeCommitOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetMergeCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413GetMergeCommit: t.procedure
    .input(GetMergeCommitInputSchema)
    .output(GetMergeCommitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
