import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRateBasedRuleRequestSchema, UpdateRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateRateBasedRule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRateBasedRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRateBasedRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
