import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServicesResponseSchema, ServiceFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListServicesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListServices: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ServiceFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A complex type that contains specifications for the namespaces that you want to list services for. </p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListServices</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
