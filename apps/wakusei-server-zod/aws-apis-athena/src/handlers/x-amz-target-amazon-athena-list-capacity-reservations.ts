import { os } from '@orpc/server'
import * as z from 'zod'
import { ListCapacityReservationsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListCapacityReservations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListCapacityReservations',
    description: 'Lists the capacity reservations for the current account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListCapacityReservationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
