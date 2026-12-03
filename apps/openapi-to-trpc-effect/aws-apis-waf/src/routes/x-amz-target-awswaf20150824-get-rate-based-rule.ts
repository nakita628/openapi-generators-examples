import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRateBasedRuleRequestSchema, GetRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRateBasedRule: t.procedure
    .input(Schema.toStandardSchemaV1(GetRateBasedRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRateBasedRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
