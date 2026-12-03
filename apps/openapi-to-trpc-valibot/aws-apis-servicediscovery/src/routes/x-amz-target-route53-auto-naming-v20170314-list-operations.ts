import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListOperationsResponseSchema, OperationFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListOperationsRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListOperations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            OperationFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A complex type that contains specifications for the operations that you want to list, for example, operations that you started between a specified start date and end date.</p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListOperations</code>.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListOperationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
