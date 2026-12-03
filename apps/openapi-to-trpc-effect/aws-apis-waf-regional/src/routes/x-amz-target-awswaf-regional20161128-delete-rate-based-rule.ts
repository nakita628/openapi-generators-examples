import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRateBasedRuleRequestSchema, DeleteRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteRateBasedRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRateBasedRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRateBasedRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
