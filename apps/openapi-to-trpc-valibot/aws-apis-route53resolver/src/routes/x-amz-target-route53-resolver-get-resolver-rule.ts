import { initTRPC, TRPCError } from '@trpc/server'
import { GetResolverRuleRequestSchema, GetResolverRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverRule: t.procedure
    .input(GetResolverRuleRequestSchema)
    .output(GetResolverRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
