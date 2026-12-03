import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRuleGroupRequestSchema, CreateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CreateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20190729CreateRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
