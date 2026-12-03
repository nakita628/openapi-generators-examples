import { initTRPC, TRPCError } from '@trpc/server'
import {
  MergePullRequestByFastForwardInputSchema,
  MergePullRequestByFastForwardOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergePullRequestByFastForwardRouter = t.router({
  postXAmzTargetCodeCommit20150413MergePullRequestByFastForward: t.procedure
    .input(MergePullRequestByFastForwardInputSchema)
    .output(MergePullRequestByFastForwardOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
