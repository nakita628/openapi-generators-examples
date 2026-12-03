import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePullRequestApprovalRuleInputSchema,
  CreatePullRequestApprovalRuleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleRouter = t.router({
  postXAmzTargetCodeCommit20150413CreatePullRequestApprovalRule: t.procedure
    .input(CreatePullRequestApprovalRuleInputSchema)
    .output(CreatePullRequestApprovalRuleOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
