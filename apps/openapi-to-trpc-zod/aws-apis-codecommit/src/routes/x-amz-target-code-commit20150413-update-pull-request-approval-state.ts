import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePullRequestApprovalStateInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalState: t.procedure
    .input(UpdatePullRequestApprovalStateInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
