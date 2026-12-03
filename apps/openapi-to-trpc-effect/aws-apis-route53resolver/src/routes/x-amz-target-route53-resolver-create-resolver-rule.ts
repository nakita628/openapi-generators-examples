import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateResolverRuleRequestSchema, CreateResolverRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverCreateResolverRule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateResolverRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateResolverRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
