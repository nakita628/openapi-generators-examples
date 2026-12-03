import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, DeviceEventTypeSchema, ListDeviceEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListDeviceEventsRouter = t.router({
  postXAmzTargetAlexaForBusinessListDeviceEvents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
