import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, DeviceEventTypeSchema, ListDeviceEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListDeviceEventsRouter = t.router({
  postXAmzTargetAlexaForBusinessListDeviceEvents: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DeviceArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of a device.'))]),
        EventType: v.optional(
          v.intersect([
            DeviceEventTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                "The event type to filter device events. If EventType isn't specified, this returns a list of all device events in reverse chronological order. If EventType is specified, this returns a list of device events for that EventType in reverse chronological order. ",
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListDeviceEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
