import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetResolverQueryLogConfigPolicyRequestSchema,
  GetResolverQueryLogConfigPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetResolverQueryLogConfigPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResolverQueryLogConfigPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
