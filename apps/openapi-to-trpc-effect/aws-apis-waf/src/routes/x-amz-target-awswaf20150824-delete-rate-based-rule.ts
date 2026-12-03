import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRateBasedRuleRequestSchema, DeleteRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteRateBasedRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRateBasedRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRateBasedRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
