import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRuleRequestSchema, DeleteRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
