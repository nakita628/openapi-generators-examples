import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FiltersSchema, ListResolverEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverEndpointsRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverEndpoints: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An optional specification to return a subset of Resolver endpoints, such as all inbound Resolver endpoints.</p> <note> <p>If you submit a second or subsequent <code>ListResolverEndpoints</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResolverEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
