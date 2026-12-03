import { initTRPC, TRPCError } from '@trpc/server'
import { GetManagedRuleSetRequestSchema, GetManagedRuleSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetManagedRuleSetRouter = t.router({
  postXAmzTargetAWSWAF20190729GetManagedRuleSet: t.procedure
    .input(GetManagedRuleSetRequestSchema)
    .output(GetManagedRuleSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
