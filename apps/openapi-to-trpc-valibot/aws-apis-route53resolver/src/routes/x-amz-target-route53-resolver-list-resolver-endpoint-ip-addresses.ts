import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListResolverEndpointIpAddressesResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverEndpointIpAddressesRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverEndpointIpAddresses: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResolverEndpointId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the Resolver endpoint that you want to get IP addresses for.'),
          ),
        ]),
      }),
    )
    .output(ListResolverEndpointIpAddressesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
