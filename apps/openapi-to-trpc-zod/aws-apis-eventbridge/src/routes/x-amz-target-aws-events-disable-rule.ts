import { initTRPC, TRPCError } from '@trpc/server'
import { DisableRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDisableRuleRouter = t.router({
  postXAmzTargetAWSEventsDisableRule: t.procedure.input(DisableRuleRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
