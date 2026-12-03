import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutRuleRequestSchema, PutRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutRuleRouter = t.router({
  postXAmzTargetAWSEventsPutRule: t.procedure
    .input(Schema.toStandardSchemaV1(PutRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
