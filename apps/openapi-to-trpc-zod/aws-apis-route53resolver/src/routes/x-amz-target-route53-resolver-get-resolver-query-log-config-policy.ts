import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetResolverQueryLogConfigPolicyRequestSchema,
  GetResolverQueryLogConfigPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicy: t.procedure
    .input(GetResolverQueryLogConfigPolicyRequestSchema)
    .output(GetResolverQueryLogConfigPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
