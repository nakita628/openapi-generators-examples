import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateResolverEndpointIpAddressRequestSchema,
  AssociateResolverEndpointIpAddressResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressRouter = t.router({
  postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddress: t.procedure
    .input(AssociateResolverEndpointIpAddressRequestSchema)
    .output(AssociateResolverEndpointIpAddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
