import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdatePullRequestApprovalRuleContentInputSchema,
  UpdatePullRequestApprovalRuleContentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContent: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePullRequestApprovalRuleContentInputSchema))
    .output(Schema.toStandardSchemaV1(UpdatePullRequestApprovalRuleContentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
