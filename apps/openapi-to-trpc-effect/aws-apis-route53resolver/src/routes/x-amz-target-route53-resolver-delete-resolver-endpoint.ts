import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteResolverEndpointRequestSchema,
  DeleteResolverEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteResolverEndpointRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteResolverEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResolverEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteResolverEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
