import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateResolverEndpointRequestSchema,
  UpdateResolverEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateResolverEndpointRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateResolverEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateResolverEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateResolverEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
