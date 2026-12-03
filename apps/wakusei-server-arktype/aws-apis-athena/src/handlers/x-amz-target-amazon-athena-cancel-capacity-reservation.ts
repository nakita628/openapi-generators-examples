import { os } from '@orpc/server'
import {
  CancelCapacityReservationInputSchema,
  CancelCapacityReservationOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaCancelCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.CancelCapacityReservation',
    description:
      'Cancels the capacity reservation with the specified name. Cancelled reservations remain in your account and will be deleted 45 days after cancellation. During the 45 days, you cannot re-purpose or reuse a reservation that has been cancelled, but you can refer to its tags and view it for historical reference. ',
    successDescription: 'Success',
  })
  .input(CancelCapacityReservationInputSchema)
  .output(CancelCapacityReservationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
