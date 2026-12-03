import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRuleRequestSchema, UpdateRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateRule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
