import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListLocationsOutputSchema, LocationFilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListLocationsRouter = t.router({
  postXAmzTargetGameLiftListLocations: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            LocationFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLocationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
