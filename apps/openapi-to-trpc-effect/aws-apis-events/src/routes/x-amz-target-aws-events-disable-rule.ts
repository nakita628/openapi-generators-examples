import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDisableRuleRouter = t.router({
  postXAmzTargetAWSEventsDisableRule: t.procedure
    .input(Schema.toStandardSchemaV1(DisableRuleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
