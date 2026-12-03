import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        organizerUserId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        associations: v.pipe(
          v.array(ExternalAssociationCreateRequestSchema),
          v.description(
            'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
          ),
          v.metadata({ examples: [null] }),
        ),
        emailReminderSchedule: ExternalEmailReminderScheduleSchema,
        properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
        timezone: v.pipe(
          v.string(),
          v.description(
            'A string representing the timezone in which the meeting event is scheduled.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ExternalCalenderMeetingEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinks: t.procedure
    .input(
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: [null] })),
          organizerUserId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          type: v.pipe(
            v.picklist(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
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
      v.object({
        slug: v.pipe(v.string(), v.metadata({ examples: [null] })),
        timezone: v.pipe(v.string(), v.metadata({ examples: [null] })),
        monthOffset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ExternalLinkAvailabilityAndBusyTimesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinksBookSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.metadata({ examples: [null] })),
        timezone: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(ExternalBookingInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
