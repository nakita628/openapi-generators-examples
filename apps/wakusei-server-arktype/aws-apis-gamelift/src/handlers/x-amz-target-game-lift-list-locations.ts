import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListLocationsOutputSchema, LocationFilterListSchema } from '../components'

export const postXAmzTargetGameLiftListLocations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ListLocations',
    description: 'Lists all custom and Amazon Web Services locations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(LocationFilterListSchema).and(
        type('unknown').describe(
          'Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.',
        ),
      ),
    }),
  )
  .output(ListLocationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
