import { os } from '@orpc/server'
import { ListApiDestinationsRequestSchema, ListApiDestinationsResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListApiDestinations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListApiDestinations',
    description: 'Retrieves a list of API destination in the account in the current Region.',
    successDescription: 'Success',
  })
  .input(ListApiDestinationsRequestSchema)
  .output(ListApiDestinationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
