import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTargetsByRuleRequestSchema, ListTargetsByRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListTargetsByRuleRouter = t.router({
  postXAmzTargetAWSEventsListTargetsByRule: t.procedure
    .input(Schema.toStandardSchemaV1(ListTargetsByRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTargetsByRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
