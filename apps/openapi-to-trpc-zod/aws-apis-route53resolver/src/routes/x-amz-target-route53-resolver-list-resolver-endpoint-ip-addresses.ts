import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListResolverEndpointIpAddressesResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverEndpointIpAddressesRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverEndpointIpAddresses: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResolverEndpointId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the Resolver endpoint that you want to get IP addresses for.',
            }),
        ),
      }),
    )
    .output(ListResolverEndpointIpAddressesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
