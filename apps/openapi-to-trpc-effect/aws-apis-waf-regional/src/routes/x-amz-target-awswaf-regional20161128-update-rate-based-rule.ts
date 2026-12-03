import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRateBasedRuleRequestSchema, UpdateRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateRateBasedRule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRateBasedRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRateBasedRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
