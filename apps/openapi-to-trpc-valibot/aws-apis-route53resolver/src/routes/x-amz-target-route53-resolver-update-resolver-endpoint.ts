import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateResolverEndpointRequestSchema,
  UpdateResolverEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateResolverEndpointRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateResolverEndpoint: t.procedure
    .input(UpdateResolverEndpointRequestSchema)
    .output(UpdateResolverEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
