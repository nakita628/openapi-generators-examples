import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutResolverRulePolicyRequestSchema,
  PutResolverRulePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverPutResolverRulePolicyRouter = t.router({
  postXAmzTargetRoute53ResolverPutResolverRulePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutResolverRulePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutResolverRulePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
