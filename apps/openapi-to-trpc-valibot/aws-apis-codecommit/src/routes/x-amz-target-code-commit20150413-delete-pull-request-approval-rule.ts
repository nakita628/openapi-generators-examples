import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeletePullRequestApprovalRuleInputSchema,
  DeletePullRequestApprovalRuleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleRouter = t.router({
  postXAmzTargetCodeCommit20150413DeletePullRequestApprovalRule: t.procedure
    .input(DeletePullRequestApprovalRuleInputSchema)
    .output(DeletePullRequestApprovalRuleOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
