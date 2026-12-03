import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRuleRequestSchema, UpdateRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateRule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
