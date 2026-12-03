import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OverridePullRequestApprovalRulesInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesRouter = t.router({
  postXAmzTargetCodeCommit20150413OverridePullRequestApprovalRules: t.procedure
    .input(Schema.toStandardSchemaV1(OverridePullRequestApprovalRulesInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
