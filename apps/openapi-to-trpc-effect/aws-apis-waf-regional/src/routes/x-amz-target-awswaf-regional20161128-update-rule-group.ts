import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRuleGroupRequestSchema, UpdateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
