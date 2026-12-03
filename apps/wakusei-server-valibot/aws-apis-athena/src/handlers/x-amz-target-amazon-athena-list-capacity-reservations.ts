import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListCapacityReservationsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListCapacityReservations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListCapacityReservations',
    description: 'Lists the capacity reservations for the current account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListCapacityReservationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
