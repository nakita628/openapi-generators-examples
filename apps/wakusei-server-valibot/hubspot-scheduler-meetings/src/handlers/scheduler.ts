import { os } from '@orpc/server'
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

export const postScheduler202609MeetingsCalendar = os
  .route({
    method: 'POST',
    path: '/scheduler/2026-09/meetings/calendar',
    tags: ['Advanced'],
    summary: 'Create meeting',
    description:
      'Create a new calendar meeting event in your HubSpot account. This endpoint allows you to specify details such as the meeting title, start and end times, and associated users. The organizerUserId is required to identify the meeting organizer.',
    successDescription: 'successful operation',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduler202609MeetingsMeetingLinks = os
  .route({
    method: 'GET',
    path: '/scheduler/2026-09/meetings/meeting-links',
    tags: ['Basic'],
    summary: 'List Meeting Links',
    description:
      'Retrieve a list of meeting links available in the HubSpot account. This endpoint allows filtering by various criteria such as meeting name, organizer user ID, and meeting type. It supports pagination to navigate through large sets of results.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      organizerUserId: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      type: v.optional(
        v.pipe(
          v.picklist(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CollectionResponseWithTotalExternalLinkMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScheduler202609MeetingsMeetingLinksBook = os
  .route({
    method: 'POST',
    path: '/scheduler/2026-09/meetings/meeting-links/book',
    tags: ['Advanced'],
    summary: 'Book Meeting',
    description:
      "Book a meeting using a specified meeting link. This endpoint allows you to create a meeting by providing necessary details such as duration, email, and start time. It is useful for scheduling meetings programmatically through HubSpot's API.",
    successDescription: 'successful operation',
  })
  .input(ExternalMeetingBookingSchema)
  .output(ExternalMeetingBookingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlug = os
  .route({
    method: 'GET',
    path: '/scheduler/2026-09/meetings/meeting-links/book/availability-page/{slug}',
    tags: ['Basic'],
    summary: 'Retrieve availability',
    description:
      'Retrieve the availability and busy times for a specific meeting link. This endpoint is useful for checking available slots for booking meetings based on the provided slug. It requires specifying the timezone and optionally allows adjusting the month view with an offset.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.metadata({ examples: [null] })),
      timezone: v.pipe(v.string(), v.metadata({ examples: [null] })),
      monthOffset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(ExternalLinkAvailabilityAndBusyTimesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduler202609MeetingsMeetingLinksBookSlug = os
  .route({
    method: 'GET',
    path: '/scheduler/2026-09/meetings/meeting-links/book/{slug}',
    tags: ['Basic'],
    summary: 'Retrieve booking info',
    description:
      'Retrieve detailed booking information for a specific meeting link using its slug. This endpoint provides insights into the availability and settings associated with the meeting link. It is useful for understanding the booking context and ensuring that the correct timezone is applied.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      slug: v.pipe(v.string(), v.metadata({ examples: [null] })),
      timezone: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(ExternalBookingInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
