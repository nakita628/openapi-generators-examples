import { os } from '@orpc/server'
import * as z from 'zod'
import { ListLocationsOutputSchema, LocationFilterListSchema } from '../components'

export const postXAmzTargetGameLiftListLocations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ListLocations',
    description: 'Lists all custom and Amazon Web Services locations.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
