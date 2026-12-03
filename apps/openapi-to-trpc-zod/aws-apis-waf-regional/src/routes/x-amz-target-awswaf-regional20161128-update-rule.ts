import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRuleRequestSchema, UpdateRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateRule: t.procedure
    .input(UpdateRuleRequestSchema)
    .output(UpdateRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
