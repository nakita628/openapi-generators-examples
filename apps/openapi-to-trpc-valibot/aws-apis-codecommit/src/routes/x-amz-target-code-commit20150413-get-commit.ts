import { initTRPC, TRPCError } from '@trpc/server'
import { GetCommitInputSchema, GetCommitOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommit: t.procedure
    .input(GetCommitInputSchema)
    .output(GetCommitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
