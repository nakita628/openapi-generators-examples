import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRateBasedRuleRequestSchema, CreateRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRateBasedRule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRateBasedRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRateBasedRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
