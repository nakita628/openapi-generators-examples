import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutResolverQueryLogConfigPolicyRequestSchema,
  PutResolverQueryLogConfigPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyRouter = t.router({
  postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicy: t.procedure
    .input(PutResolverQueryLogConfigPolicyRequestSchema)
    .output(PutResolverQueryLogConfigPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
