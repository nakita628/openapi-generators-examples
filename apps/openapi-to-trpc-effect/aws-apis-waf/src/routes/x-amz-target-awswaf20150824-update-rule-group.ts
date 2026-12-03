import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRuleGroupRequestSchema, UpdateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
