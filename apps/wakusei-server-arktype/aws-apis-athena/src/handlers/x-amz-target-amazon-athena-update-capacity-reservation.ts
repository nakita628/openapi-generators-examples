import { os } from '@orpc/server'
import {
  UpdateCapacityReservationInputSchema,
  UpdateCapacityReservationOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaUpdateCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.UpdateCapacityReservation',
    description:
      'Updates the number of requested data processing units for the capacity reservation with the specified name.',
    successDescription: 'Success',
  })
  .input(UpdateCapacityReservationInputSchema)
  .output(UpdateCapacityReservationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
