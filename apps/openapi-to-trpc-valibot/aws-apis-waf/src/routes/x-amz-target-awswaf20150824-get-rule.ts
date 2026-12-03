import { initTRPC, TRPCError } from '@trpc/server'
import { GetRuleRequestSchema, GetRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRule: t.procedure
    .input(GetRuleRequestSchema)
    .output(GetRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
