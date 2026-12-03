import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetResolverQueryLogConfigAssociationRequestSchema,
  GetResolverQueryLogConfigAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(GetResolverQueryLogConfigAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResolverQueryLogConfigAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
