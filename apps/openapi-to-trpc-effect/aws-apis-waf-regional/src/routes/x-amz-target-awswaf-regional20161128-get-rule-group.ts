import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRuleGroupRequestSchema, GetRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GetRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
