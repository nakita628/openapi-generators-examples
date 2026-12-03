import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRuleRequestSchema, CreateRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateRule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
