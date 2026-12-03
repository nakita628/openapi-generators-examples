import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetResolverRuleAssociationRequestSchema,
  GetResolverRuleAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverRuleAssociationRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverRuleAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(GetResolverRuleAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResolverRuleAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
