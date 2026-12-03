import { initTRPC, TRPCError } from '@trpc/server'
import {
  MergePullRequestBySquashInputSchema,
  MergePullRequestBySquashOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergePullRequestBySquashRouter = t.router({
  postXAmzTargetCodeCommit20150413MergePullRequestBySquash: t.procedure
    .input(MergePullRequestBySquashInputSchema)
    .output(MergePullRequestBySquashOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
