import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutResolverRulePolicyRequestSchema,
  PutResolverRulePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverPutResolverRulePolicyRouter = t.router({
  postXAmzTargetRoute53ResolverPutResolverRulePolicy: t.procedure
    .input(PutResolverRulePolicyRequestSchema)
    .output(PutResolverRulePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
