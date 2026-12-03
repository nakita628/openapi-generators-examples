import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetResolverQueryLogConfigAssociationRequestSchema,
  GetResolverQueryLogConfigAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociation: t.procedure
    .input(GetResolverQueryLogConfigAssociationRequestSchema)
    .output(GetResolverQueryLogConfigAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
