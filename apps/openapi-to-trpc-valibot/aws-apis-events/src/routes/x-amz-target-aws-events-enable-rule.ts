import { initTRPC, TRPCError } from '@trpc/server'
import { EnableRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsEnableRuleRouter = t.router({
  postXAmzTargetAWSEventsEnableRule: t.procedure.input(EnableRuleRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
