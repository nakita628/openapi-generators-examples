import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DeviceArn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of a device.' })),
      EventType: z
        .intersection(
          DeviceEventTypeSchema,
          z
            .any()
            .meta({
              description:
                "The event type to filter device events. If EventType isn't specified, this returns a list of all device events in reverse chronological order. If EventType is specified, this returns a list of device events for that EventType in reverse chronological order. ",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDeviceEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
