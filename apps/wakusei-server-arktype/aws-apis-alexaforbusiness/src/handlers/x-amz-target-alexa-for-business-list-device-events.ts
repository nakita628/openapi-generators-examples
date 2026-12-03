import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, DeviceEventTypeSchema, ListDeviceEventsResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListDeviceEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListDeviceEvents',
    description:
      'Lists the device event history, including device connection status, for up to 30 days.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      DeviceArn: type(ArnSchema).and(type('unknown').describe('The ARN of a device.')),
      'EventType?': type(DeviceEventTypeSchema).and(
        type('unknown').describe(
          "The event type to filter device events. If EventType isn't specified, this returns a list of all device events in reverse chronological order. If EventType is specified, this returns a list of device events for that EventType in reverse chronological order. ",
        ),
      ),
    }),
  )
  .output(ListDeviceEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
