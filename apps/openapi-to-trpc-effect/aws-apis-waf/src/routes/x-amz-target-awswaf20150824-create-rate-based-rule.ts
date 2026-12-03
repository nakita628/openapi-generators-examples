import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRateBasedRuleRequestSchema, CreateRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateRateBasedRule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRateBasedRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRateBasedRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
