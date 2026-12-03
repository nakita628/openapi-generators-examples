import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateResolverEndpointRequestSchema,
  CreateResolverEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateResolverEndpointRouter = t.router({
  postXAmzTargetRoute53ResolverCreateResolverEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(CreateResolverEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateResolverEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
