import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponseWithTotalExternalLinkMetadataSchema,
  ExternalAssociationCreateRequestSchema,
  ExternalBookingInfoSchema,
  ExternalCalendarMeetingEventCreatePropertiesSchema,
  ExternalCalenderMeetingEventResponseSchema,
  ExternalEmailReminderScheduleSchema,
  ExternalLinkAvailabilityAndBusyTimesSchema,
  ExternalMeetingBookingResponseSchema,
  ExternalMeetingBookingSchema,
} from '../components'

const t = initTRPC.create()

export const schedulerRouter = t.router({
  postScheduler202609MeetingsCalendar: t.procedure
    .input(
      z.object({
        organizerUserId: z.string().meta({ examples: [null] }),
        associations: z
          .array(ExternalAssociationCreateRequestSchema)
          .meta({
            description:
              'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
            examples: [null],
          }),
        emailReminderSchedule: ExternalEmailReminderScheduleSchema,
        properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
        timezone: z
          .string()
          .meta({
            description:
              'A string representing the timezone in which the meeting event is scheduled.',
            examples: [null],
          }),
      }),
    )
    .output(ExternalCalenderMeetingEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinks: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        organizerUserId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        type: z
          .enum(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR'])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalExternalLinkMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduler202609MeetingsMeetingLinksBook: t.procedure
    .input(ExternalMeetingBookingSchema)
    .output(ExternalMeetingBookingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ examples: [null] }),
        timezone: z.string().meta({ examples: [null] }),
        monthOffset: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ExternalLinkAvailabilityAndBusyTimesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinksBookSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ examples: [null] }),
        timezone: z.string().meta({ examples: [null] }),
      }),
    )
    .output(ExternalBookingInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
