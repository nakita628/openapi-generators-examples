import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateResolverEndpointRequestSchema,
  CreateResolverEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateResolverEndpointRouter = t.router({
  postXAmzTargetRoute53ResolverCreateResolverEndpoint: t.procedure
    .input(CreateResolverEndpointRequestSchema)
    .output(CreateResolverEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
