import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePullRequestApprovalRuleInputSchema,
  CreatePullRequestApprovalRuleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleRouter = t.router({
  postXAmzTargetCodeCommit20150413CreatePullRequestApprovalRule: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePullRequestApprovalRuleInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePullRequestApprovalRuleOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
