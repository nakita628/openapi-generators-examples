import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRuleRequestSchema, CreateRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRule: t.procedure
    .input(CreateRuleRequestSchema)
    .output(CreateRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
