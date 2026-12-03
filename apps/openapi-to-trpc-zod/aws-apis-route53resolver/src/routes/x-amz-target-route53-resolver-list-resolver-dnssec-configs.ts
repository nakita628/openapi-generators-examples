import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FiltersSchema, ListResolverDnssecConfigsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverDnssecConfigsRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverDnssecConfigs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({ description: 'An optional specification to return a subset of objects.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResolverDnssecConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
