import { os } from '@orpc/server'
import { ListEventBusesRequestSchema, ListEventBusesResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListEventBuses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListEventBuses',
    description:
      'Lists all the event buses in your account, including the default event bus, custom event buses, and partner event buses.',
    successDescription: 'Success',
  })
  .input(ListEventBusesRequestSchema)
  .output(ListEventBusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
