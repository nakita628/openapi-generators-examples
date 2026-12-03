import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResolverEndpointRequestSchema, GetResolverEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverEndpointRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(GetResolverEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResolverEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
