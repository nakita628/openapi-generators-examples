import { os } from '@orpc/server'
import {
  DeleteCapacityReservationInputSchema,
  DeleteCapacityReservationOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaDeleteCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.DeleteCapacityReservation',
    description:
      'Deletes a cancelled capacity reservation. A reservation must be cancelled before it can be deleted. A deleted reservation is immediately removed from your account and can no longer be referenced, including by its ARN. A deleted reservation cannot be called by <code>GetCapacityReservation</code>, and deleted reservations do not appear in the output of <code>ListCapacityReservations</code>.',
    successDescription: 'Success',
  })
  .input(DeleteCapacityReservationInputSchema)
  .output(DeleteCapacityReservationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
