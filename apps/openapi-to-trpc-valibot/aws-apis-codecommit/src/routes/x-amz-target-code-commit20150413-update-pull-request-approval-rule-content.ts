import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdatePullRequestApprovalRuleContentInputSchema,
  UpdatePullRequestApprovalRuleContentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContent: t.procedure
    .input(UpdatePullRequestApprovalRuleContentInputSchema)
    .output(UpdatePullRequestApprovalRuleContentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
