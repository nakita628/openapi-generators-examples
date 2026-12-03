import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateResolverRuleRequestSchema,
  AssociateResolverRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverAssociateResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverAssociateResolverRule: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateResolverRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateResolverRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
