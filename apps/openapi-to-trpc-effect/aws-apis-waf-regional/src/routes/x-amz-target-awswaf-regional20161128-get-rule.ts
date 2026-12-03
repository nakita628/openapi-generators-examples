import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRuleRequestSchema, GetRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRule: t.procedure
    .input(Schema.toStandardSchemaV1(GetRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
