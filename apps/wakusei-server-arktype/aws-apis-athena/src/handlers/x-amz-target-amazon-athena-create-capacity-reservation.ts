import { os } from '@orpc/server'
import {
  CreateCapacityReservationInputSchema,
  CreateCapacityReservationOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaCreateCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.CreateCapacityReservation',
    description:
      'Creates a capacity reservation with the specified name and number of requested data processing units.',
    successDescription: 'Success',
  })
  .input(CreateCapacityReservationInputSchema)
  .output(CreateCapacityReservationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
