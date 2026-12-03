import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBranchInputSchema, DeleteBranchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteBranchRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteBranch: t.procedure
    .input(DeleteBranchInputSchema)
    .output(DeleteBranchOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
