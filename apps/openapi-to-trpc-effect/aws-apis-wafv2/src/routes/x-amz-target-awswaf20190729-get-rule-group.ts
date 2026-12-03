import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRuleGroupRequestSchema, GetRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20190729GetRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GetRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
