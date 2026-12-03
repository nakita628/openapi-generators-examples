import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetCommitsInputSchema, BatchGetCommitsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchGetCommitsRouter = t.router({
  postXAmzTargetCodeCommit20150413BatchGetCommits: t.procedure
    .input(BatchGetCommitsInputSchema)
    .output(BatchGetCommitsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
