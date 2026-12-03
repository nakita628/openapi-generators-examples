import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateChannelStreamScheduleSegmentResponseSchema,
  GetChannelStreamScheduleResponseSchema,
  UpdateChannelStreamScheduleSegmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scheduleRouter = t.router({
  getSchedule: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        id: z.array(z.string()).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        utc_offset: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetChannelStreamScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduleIcalendar: t.procedure.input(z.object({ broadcaster_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchScheduleSettings: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        is_vacation_enabled: z.boolean().exactOptional(),
        vacation_start_time: z.iso.datetime({ offset: true }).exactOptional(),
        vacation_end_time: z.iso.datetime({ offset: true }).exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduleSegment: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        start_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2021-07-01T18:00:00Z).',
          }),
        timezone: z
          .string()
          .meta({
            description:
              'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
          }),
        duration: z
          .string()
          .meta({
            description:
              'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
          }),
        is_recurring: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether the broadcast recurs weekly. Is **true** if the broadcast recurs weekly. Only partners and affiliates may add non-recurring broadcasts.',
          })
          .exactOptional(),
        category_id: z
          .string()
          .meta({
            description:
              'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The broadcast’s title. The title may contain a maximum of 140 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateChannelStreamScheduleSegmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduleSegment: t.procedure
    .input(z.object({ broadcaster_id: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScheduleSegment: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        id: z.string(),
        start_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2022-08-02T06:00:00Z).  \n  \n**NOTE**: Only partners and affiliates may update a broadcast’s start time and only for non-recurring segments.',
          })
          .exactOptional(),
        duration: z
          .string()
          .meta({
            description:
              'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
          })
          .exactOptional(),
        category_id: z
          .string()
          .meta({
            description:
              'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The broadcast’s title. The title may contain a maximum of 140 characters.',
          })
          .exactOptional(),
        is_canceled: z
          .boolean()
          .meta({
            description:
              'A Boolean value that indicates whether the broadcast is canceled. Set to **true** to cancel the segment.  \n  \n**NOTE**: For recurring segments, the API cancels the first segment after the current UTC date and time and not the specified segment (unless the specified segment is the next segment after the current UTC date and time).',
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({
            description:
              'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateChannelStreamScheduleSegmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
