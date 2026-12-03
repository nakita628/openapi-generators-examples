import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateResolverRuleRequestSchema, UpdateResolverRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateResolverRule: t.procedure
    .input(UpdateResolverRuleRequestSchema)
    .output(UpdateResolverRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
