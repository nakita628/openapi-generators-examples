import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteResolverEndpointRequestSchema,
  DeleteResolverEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteResolverEndpointRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteResolverEndpoint: t.procedure
    .input(DeleteResolverEndpointRequestSchema)
    .output(DeleteResolverEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
