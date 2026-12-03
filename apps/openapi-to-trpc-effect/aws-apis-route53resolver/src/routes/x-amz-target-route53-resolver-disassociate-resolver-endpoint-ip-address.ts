import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateResolverEndpointIpAddressRequestSchema,
  DisassociateResolverEndpointIpAddressResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressRouter = t.router({
  postXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateResolverEndpointIpAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateResolverEndpointIpAddressResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
