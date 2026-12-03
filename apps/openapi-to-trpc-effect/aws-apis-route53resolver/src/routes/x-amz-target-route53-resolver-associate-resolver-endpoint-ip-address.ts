import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateResolverEndpointIpAddressRequestSchema,
  AssociateResolverEndpointIpAddressResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressRouter = t.router({
  postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateResolverEndpointIpAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateResolverEndpointIpAddressResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
