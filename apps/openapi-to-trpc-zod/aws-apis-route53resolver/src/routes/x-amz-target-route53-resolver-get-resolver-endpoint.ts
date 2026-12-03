import { initTRPC, TRPCError } from '@trpc/server'
import { GetResolverEndpointRequestSchema, GetResolverEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverEndpointRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverEndpoint: t.procedure
    .input(GetResolverEndpointRequestSchema)
    .output(GetResolverEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
