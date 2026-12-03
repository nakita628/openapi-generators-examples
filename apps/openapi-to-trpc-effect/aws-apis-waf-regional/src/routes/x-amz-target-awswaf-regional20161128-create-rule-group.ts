import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRuleGroupRequestSchema, CreateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
