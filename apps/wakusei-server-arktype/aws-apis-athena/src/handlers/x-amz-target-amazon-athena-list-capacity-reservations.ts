import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListCapacityReservationsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListCapacityReservations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListCapacityReservations',
    description: 'Lists the capacity reservations for the current account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListCapacityReservationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
