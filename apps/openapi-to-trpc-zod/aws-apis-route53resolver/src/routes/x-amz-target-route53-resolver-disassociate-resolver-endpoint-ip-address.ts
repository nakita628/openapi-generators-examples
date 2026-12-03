import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateResolverEndpointIpAddressRequestSchema,
  DisassociateResolverEndpointIpAddressResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressRouter = t.router({
  postXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddress: t.procedure
    .input(DisassociateResolverEndpointIpAddressRequestSchema)
    .output(DisassociateResolverEndpointIpAddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
