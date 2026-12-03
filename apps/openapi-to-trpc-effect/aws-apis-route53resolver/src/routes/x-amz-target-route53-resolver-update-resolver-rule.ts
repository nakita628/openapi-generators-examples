import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateResolverRuleRequestSchema, UpdateResolverRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateResolverRule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateResolverRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateResolverRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
