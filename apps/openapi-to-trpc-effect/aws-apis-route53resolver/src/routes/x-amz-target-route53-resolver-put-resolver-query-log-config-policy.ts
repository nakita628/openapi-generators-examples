import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutResolverQueryLogConfigPolicyRequestSchema,
  PutResolverQueryLogConfigPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyRouter = t.router({
  postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutResolverQueryLogConfigPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutResolverQueryLogConfigPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
