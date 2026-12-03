import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOperationsResponseSchema, OperationFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListOperationsRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListOperations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            OperationFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A complex type that contains specifications for the operations that you want to list, for example, operations that you started between a specified start date and end date.</p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListOperations</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
