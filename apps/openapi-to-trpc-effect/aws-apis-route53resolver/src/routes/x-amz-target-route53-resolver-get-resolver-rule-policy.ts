import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetResolverRulePolicyRequestSchema,
  GetResolverRulePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverRulePolicyRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverRulePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetResolverRulePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResolverRulePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
