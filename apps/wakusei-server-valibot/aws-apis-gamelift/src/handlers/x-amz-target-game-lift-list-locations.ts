import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListLocationsOutputSchema, LocationFilterListSchema } from '../components'

export const postXAmzTargetGameLiftListLocations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ListLocations',
    description: 'Lists all custom and Amazon Web Services locations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          LocationFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListLocationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
