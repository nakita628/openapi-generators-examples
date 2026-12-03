import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResolverRuleRequestSchema, DeleteResolverRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteResolverRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResolverRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteResolverRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
