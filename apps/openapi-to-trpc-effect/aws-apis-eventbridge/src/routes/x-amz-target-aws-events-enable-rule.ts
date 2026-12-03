import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsEnableRuleRouter = t.router({
  postXAmzTargetAWSEventsEnableRule: t.procedure
    .input(Schema.toStandardSchemaV1(EnableRuleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
