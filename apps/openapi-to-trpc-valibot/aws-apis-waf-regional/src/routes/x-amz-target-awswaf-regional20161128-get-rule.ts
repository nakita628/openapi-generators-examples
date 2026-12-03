import { initTRPC, TRPCError } from '@trpc/server'
import { GetRuleRequestSchema, GetRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRule: t.procedure
    .input(GetRuleRequestSchema)
    .output(GetRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
