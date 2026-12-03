import { os } from '@orpc/server'
import {
  GetCapacityReservationInputSchema,
  GetCapacityReservationOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaGetCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetCapacityReservation',
    description: 'Returns information about the capacity reservation with the specified name.',
    successDescription: 'Success',
  })
  .input(GetCapacityReservationInputSchema)
  .output(GetCapacityReservationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
