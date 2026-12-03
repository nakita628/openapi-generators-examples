import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizerUserId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          associations: Schema.Array(ExternalAssociationCreateRequestSchema).annotate({
            description:
              'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
            jsonSchemaExamples: [null],
          }),
          emailReminderSchedule: ExternalEmailReminderScheduleSchema,
          properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
          timezone: Schema.String.annotate({
            description:
              'A string representing the timezone in which the meeting event is scheduled.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalCalenderMeetingEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          organizerUserId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseWithTotalExternalLinkMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduler202609MeetingsMeetingLinksBook: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalMeetingBookingSchema))
    .output(Schema.toStandardSchemaV1(ExternalMeetingBookingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          timezone: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          monthOffset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalLinkAvailabilityAndBusyTimesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduler202609MeetingsMeetingLinksBookSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          timezone: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalBookingInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
