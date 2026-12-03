import { initTRPC, TRPCError } from '@trpc/server'
import { MergeBranchesBySquashInputSchema, MergeBranchesBySquashOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergeBranchesBySquashRouter = t.router({
  postXAmzTargetCodeCommit20150413MergeBranchesBySquash: t.procedure
    .input(MergeBranchesBySquashInputSchema)
    .output(MergeBranchesBySquashOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
