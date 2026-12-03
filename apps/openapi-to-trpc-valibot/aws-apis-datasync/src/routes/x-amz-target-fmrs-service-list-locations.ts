import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListLocationsResponseSchema, LocationFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListLocationsRouter = t.router({
  postXAmzTargetFmrsServiceListLocations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            LocationFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'You can use API filters to narrow down the list of resources returned by <code>ListLocations</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListLocations</code> with filter name <code>LocationType S3</code> and <code>Operator Equals</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
