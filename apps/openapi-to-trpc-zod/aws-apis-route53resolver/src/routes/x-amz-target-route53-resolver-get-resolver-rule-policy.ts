import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetResolverRulePolicyRequestSchema,
  GetResolverRulePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverRulePolicyRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverRulePolicy: t.procedure
    .input(GetResolverRulePolicyRequestSchema)
    .output(GetResolverRulePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
