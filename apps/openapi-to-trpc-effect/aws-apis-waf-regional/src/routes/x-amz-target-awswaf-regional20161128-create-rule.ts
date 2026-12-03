import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRuleRequestSchema, CreateRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
