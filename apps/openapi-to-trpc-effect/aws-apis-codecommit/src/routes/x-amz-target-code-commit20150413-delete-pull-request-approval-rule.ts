import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeletePullRequestApprovalRuleInputSchema,
  DeletePullRequestApprovalRuleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleRouter = t.router({
  postXAmzTargetCodeCommit20150413DeletePullRequestApprovalRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePullRequestApprovalRuleInputSchema))
    .output(Schema.toStandardSchemaV1(DeletePullRequestApprovalRuleOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
