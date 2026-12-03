import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResolverRuleRequestSchema, GetResolverRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverRule: t.procedure
    .input(Schema.toStandardSchemaV1(GetResolverRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResolverRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
