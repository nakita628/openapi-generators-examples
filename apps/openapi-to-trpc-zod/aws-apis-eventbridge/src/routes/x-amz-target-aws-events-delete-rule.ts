import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteRuleRouter = t.router({
  postXAmzTargetAWSEventsDeleteRule: t.procedure.input(DeleteRuleRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
