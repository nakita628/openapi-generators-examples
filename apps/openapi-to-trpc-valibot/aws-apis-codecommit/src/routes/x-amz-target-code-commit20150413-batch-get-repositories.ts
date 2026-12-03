import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetRepositoriesInputSchema, BatchGetRepositoriesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchGetRepositoriesRouter = t.router({
  postXAmzTargetCodeCommit20150413BatchGetRepositories: t.procedure
    .input(BatchGetRepositoriesInputSchema)
    .output(BatchGetRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
