import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRuleGroupRequestSchema, DeleteRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
