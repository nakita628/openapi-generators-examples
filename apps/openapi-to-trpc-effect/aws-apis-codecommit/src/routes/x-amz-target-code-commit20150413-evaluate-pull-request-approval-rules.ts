import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EvaluatePullRequestApprovalRulesInputSchema,
  EvaluatePullRequestApprovalRulesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesRouter = t.router({
  postXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRules: t.procedure
    .input(Schema.toStandardSchemaV1(EvaluatePullRequestApprovalRulesInputSchema))
    .output(Schema.toStandardSchemaV1(EvaluatePullRequestApprovalRulesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
