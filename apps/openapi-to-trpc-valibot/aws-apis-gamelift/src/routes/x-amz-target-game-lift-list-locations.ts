import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListLocationsOutputSchema, LocationFilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListLocationsRouter = t.router({
  postXAmzTargetGameLiftListLocations: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            LocationFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListLocationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
