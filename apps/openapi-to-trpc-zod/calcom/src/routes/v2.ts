import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddAttendeeOutput20240813Schema,
  AddGuestsOutput20240813Schema,
  AddressFieldInput20240614Schema,
  BaseBookingLimitsCount20240614Schema,
  BaseBookingLimitsDuration20240614Schema,
  BaseConfirmationPolicy20240614Schema,
  BookerActiveBookingsLimit20240614Schema,
  BookerLayouts20240614Schema,
  BookingReferencesOutput20240813Schema,
  BooleanFieldInput20240614Schema,
  BusinessDaysWindow20240614Schema,
  CalVideoSettingsSchema,
  CalendarDaysWindow20240614Schema,
  CalendarEventStatusSchema,
  CalendarLinksOutput20240813Schema,
  CancelBookingInput20240813Schema,
  CancelBookingOutput20240813Schema,
  CancelSeatedBookingInput20240813Schema,
  CheckboxGroupFieldInput20240614Schema,
  ConferencingAppOutputResponseDtoSchema,
  ConferencingAppsOutputResponseDtoSchema,
  ConnectedCalendarsOutputSchema,
  CreateBookingInput20240813Schema,
  CreateBookingOutput20240813Schema,
  CreateEventAttendeeSchema,
  CreateEventDateTimeWithZoneSchema,
  CreateEventTypeInput20240614Schema,
  CreateEventTypeOutput20240614Schema,
  CreateIcsFeedInputDtoSchema,
  CreateIcsFeedOutputResponseDtoSchema,
  CreateManagedUserOutputSchema,
  CreateOAuthClientInputSchema,
  CreateOAuthClientResponseDtoSchema,
  CreatePrivateLinkOutputSchema,
  CreateRecurringBookingInput20240813Schema,
  CreateScheduleInput20240611Schema,
  CreateScheduleOutput20240611Schema,
  CreateWebhookInputDtoSchema,
  DeleteEventTypeOutput20240614Schema,
  DeleteManyWebhooksOutputResponseDtoSchema,
  DeletePrivateLinkOutputSchema,
  DeleteScheduleOutput20240611Schema,
  DeletedCalendarCredentialsOutputResponseDtoSchema,
  DestinationCalendar20240614Schema,
  DestinationCalendarsInputBodyDtoSchema,
  DestinationCalendarsOutputResponseDtoSchema,
  DisableCancelling20240614Schema,
  DisableRescheduling20240614Schema,
  Disabled20240614Schema,
  DisconnectConferencingAppOutputResponseDtoSchema,
  EmailDefaultFieldInput20240614Schema,
  EventTypeColor20240614Schema,
  EventTypeWebhookOutputResponseDtoSchema,
  EventTypeWebhooksOutputResponseDtoSchema,
  GetBookingAttendeeOutput20240813Schema,
  GetBookingAttendeesOutput20240813Schema,
  GetBookingOutput20240813Schema,
  GetBookingRecordingsOutputSchema,
  GetBookingTranscriptsOutputSchema,
  GetBookingVideoSessionsOutputSchema,
  GetBookingsOutput20240813Schema,
  GetBusyTimesOutputSchema,
  GetConferencingAppsOauthUrlResponseDtoSchema,
  GetDefaultConferencingAppOutputResponseDtoSchema,
  GetDefaultScheduleOutput20240611Schema,
  GetEventTypeOutput20240614Schema,
  GetEventTypesOutput20240614Schema,
  GetManagedUserOutputSchema,
  GetManagedUsersOutputSchema,
  GetMeOutputSchema,
  GetOAuthClientResponseDtoSchema,
  GetOAuthClientsResponseDtoSchema,
  GetPrivateLinksOutputSchema,
  GetReservedSlotOutput20240904Schema,
  GetScheduleOutput20240611Schema,
  GetSchedulesOutput20240611Schema,
  GetUnifiedCalendarEventOutputSchema,
  GuestSchema,
  GuestsDefaultFieldInput20240614Schema,
  InputAddressLocation20240614Schema,
  InputAttendeeAddressLocation20240614Schema,
  InputAttendeeDefinedLocation20240614Schema,
  InputAttendeePhoneLocation20240614Schema,
  InputIntegrationLocation20240614Schema,
  InputLinkLocation20240614Schema,
  InputPhoneLocation20240614Schema,
  KeysResponseDtoSchema,
  ListConnectionsOutputSchema,
  ListUnifiedCalendarEventsOutputSchema,
  LocationDefaultFieldInput20240614Schema,
  MarkAbsentAttendeeSchema,
  MarkAbsentBookingOutput20240813Schema,
  MultiEmailFieldInput20240614Schema,
  MultiSelectFieldInput20240614Schema,
  NameDefaultFieldInput20240614Schema,
  NotesDefaultFieldInput20240614Schema,
  NumberFieldInput20240614Schema,
  OAuth2ClientResponseDtoSchema,
  OAuth2ExchangeConfidentialInputSchema,
  OAuth2ExchangePublicInputSchema,
  OAuth2RefreshConfidentialInputSchema,
  OAuth2RefreshPublicInputSchema,
  OAuth2TokensDtoSchema,
  OAuthClientWebhookOutputResponseDtoSchema,
  OAuthClientWebhooksOutputResponseDtoSchema,
  PhoneFieldInput20240614Schema,
  RadioGroupFieldInput20240614Schema,
  RangeWindow20240614Schema,
  ReassignBookingOutput20240813Schema,
  Recurrence20240614Schema,
  RefreshApiKeyInputSchema,
  RefreshApiKeyOutputSchema,
  RemoveAttendeeOutput20240813Schema,
  RequestEmailVerificationInputSchema,
  RequestEmailVerificationOutputSchema,
  RequestPhoneVerificationInputSchema,
  RequestPhoneVerificationOutputSchema,
  RescheduleBookingInput20240813Schema,
  RescheduleBookingOutput20240813Schema,
  RescheduleReasonDefaultFieldInput20240614Schema,
  RescheduleSeatedBookingInput20240813Schema,
  ReserveSlotInput20240904Schema,
  ReserveSlotOutputResponse20240904Schema,
  ScheduleAvailabilityInput20240611Schema,
  ScheduleOverrideInput20240611Schema,
  Seats20240614Schema,
  SelectFieldInput20240614Schema,
  SelectedCalendarOutputResponseDtoSchema,
  SelectedCalendarsInputDtoSchema,
  SetDefaultConferencingAppOutputResponseDtoSchema,
  StripConnectOutputResponseDtoSchema,
  StripCredentialsCheckOutputResponseDtoSchema,
  StripCredentialsSaveOutputResponseDtoSchema,
  TextAreaFieldInput20240614Schema,
  TextFieldInput20240614Schema,
  TitleDefaultFieldInput20240614Schema,
  UpdateBookingInputAttendeeAddressLocation20240813Schema,
  UpdateBookingInputAttendeeDefinedLocation20240813Schema,
  UpdateBookingInputAttendeePhoneLocation20240813Schema,
  UpdateBookingInputIntegrationLocation20240813Schema,
  UpdateBookingInputLinkLocation20240813Schema,
  UpdateBookingInputPhoneLocation20240813Schema,
  UpdateBookingLocationOutput20240813Schema,
  UpdateCalendarEventAttendeeSchema,
  UpdateEventTypeOutput20240614Schema,
  UpdateInputAddressLocation20240813Schema,
  UpdateManagedUserInputSchema,
  UpdateMeOutputSchema,
  UpdatePrivateLinkOutputSchema,
  UpdateScheduleOutput20240611Schema,
  UserVerifiedEmailOutputSchema,
  UserVerifiedEmailsOutputSchema,
  UserVerifiedPhoneOutputSchema,
  UserVerifiedPhonesOutputSchema,
  UserWebhookOutputResponseDtoSchema,
  UserWebhooksOutputResponseDtoSchema,
  VerifyEmailInputSchema,
  VerifyPhoneInputSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ApiKeysRefresh: t.procedure
    .input(RefreshApiKeyInputSchema)
    .output(RefreshApiKeyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Bookings: t.procedure
    .input(
      z.object({
        status: z
          .array(z.enum(['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed']))
          .meta({ examples: ['?status=upcoming,past'] })
          .exactOptional(),
        attendeeEmail: z
          .string()
          .meta({ examples: ['example@domain.com'] })
          .exactOptional(),
        attendeeName: z
          .string()
          .meta({ examples: ['John Doe'] })
          .exactOptional(),
        bookingUid: z
          .string()
          .meta({ examples: ['2NtaeaVcKfpmSZ4CthFdfk'] })
          .exactOptional(),
        eventTypeIds: z
          .string()
          .meta({ examples: ['?eventTypeIds=100,200'] })
          .exactOptional(),
        eventTypeId: z
          .string()
          .meta({ examples: ['?eventTypeId=100'] })
          .exactOptional(),
        teamsIds: z
          .string()
          .meta({ examples: ['?teamIds=50,60'] })
          .exactOptional(),
        teamId: z
          .string()
          .meta({ examples: ['?teamId=50'] })
          .exactOptional(),
        afterStart: z
          .string()
          .meta({ examples: ['?afterStart=2025-03-07T10:00:00.000Z'] })
          .exactOptional(),
        beforeEnd: z
          .string()
          .meta({ examples: ['?beforeEnd=2025-03-07T11:00:00.000Z'] })
          .exactOptional(),
        afterCreatedAt: z
          .string()
          .meta({ examples: ['?afterCreatedAt=2025-03-07T10:00:00.000Z'] })
          .exactOptional(),
        beforeCreatedAt: z
          .string()
          .meta({ examples: ['?beforeCreatedAt=2025-03-14T11:00:00.000Z'] })
          .exactOptional(),
        afterUpdatedAt: z
          .string()
          .meta({ examples: ['?afterUpdatedAt=2025-03-07T10:00:00.000Z'] })
          .exactOptional(),
        beforeUpdatedAt: z
          .string()
          .meta({ examples: ['?beforeUpdatedAt=2025-03-14T11:00:00.000Z'] })
          .exactOptional(),
        sortStart: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['?sortStart=asc OR ?sortStart=desc'] })
          .exactOptional(),
        sortEnd: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['?sortEnd=asc OR ?sortEnd=desc'] })
          .exactOptional(),
        sortCreated: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['?sortCreated=asc OR ?sortCreated=desc'] })
          .exactOptional(),
        sortUpdatedAt: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['?sortUpdated=asc OR ?sortUpdated=desc'] })
          .exactOptional(),
        take: z
          .number()
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        skip: z
          .number()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(GetBookingsOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Bookings: t.procedure
    .input(z.xor([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]))
    .output(CreateBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBySeatSeatUid: t.procedure
    .input(z.object({ seatUid: z.string() }))
    .output(GetBookingOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUid: t.procedure
    .input(z.object({ bookingUid: z.string() }))
    .output(GetBookingOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidRecordings: t.procedure
    .input(z.object({ bookingUid: z.string() }))
    .output(GetBookingRecordingsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidTranscripts: t.procedure
    .input(z.object({ bookingUid: z.string() }))
    .output(GetBookingTranscriptsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReschedule: t.procedure
    .input(
      z.object({
        bookingUid: z.string(),
        body: z.xor([
          RescheduleBookingInput20240813Schema,
          RescheduleSeatedBookingInput20240813Schema,
        ]),
      }),
    )
    .output(RescheduleBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidCancel: t.procedure
    .input(
      z.object({
        bookingUid: z.string(),
        body: z.xor([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
      }),
    )
    .output(CancelBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidMarkAbsent: t.procedure
    .input(
      z.object({
        bookingUid: z.string(),
        host: z
          .boolean()
          .meta({ description: 'Whether the host was absent', examples: [false] })
          .exactOptional(),
        attendees: z.array(MarkAbsentAttendeeSchema).exactOptional(),
      }),
    )
    .output(MarkAbsentBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReassign: t.procedure
    .input(z.object({ bookingUid: z.string() }))
    .output(ReassignBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReassignUserId: t.procedure
    .input(
      z.object({
        bookingUid: z.string(),
        userId: z.number(),
        reason: z
          .string()
          .meta({
            description: 'Reason for reassigning the booking',
            examples: ['Host has to take another call'],
          })
          .exactOptional(),
      }),
    )
    .output(ReassignBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidConfirm: t.procedure
    .input(z.object({ bookingUid: z.string() }))
    .output(GetBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidDecline: t.procedure
    .input(
      z.object({
        bookingUid: z.string(),
        reason: z
          .string()
          .meta({
            description: 'Reason for declining a booking that requires a confirmation',
            examples: ['Host has to take another call'],
          })
          .exactOptional(),
      }),
    )
    .output(GetBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidCalendarLinks: t.procedure
    .input(z.object({ bookingUid: z.string() }))
    .output(CalendarLinksOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidReferences: t.procedure
    .input(
      z.object({
        bookingUid: z.string(),
        type: z
          .enum([
            'google_calendar',
            'office365_calendar',
            'daily_video',
            'google_video',
            'office365_video',
            'zoom_video',
          ])
          .meta({ examples: ['google_calendar'] })
          .exactOptional(),
      }),
    )
    .output(BookingReferencesOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidConferencingSessions: t.procedure
    .input(z.object({ bookingUid: z.string() }))
    .output(GetBookingVideoSessionsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2BookingsBookingUidLocation: t.procedure
    .input(
      z.object({
        bookingUid: z.string(),
        location: z
          .xor([
            UpdateInputAddressLocation20240813Schema,
            UpdateBookingInputAttendeeAddressLocation20240813Schema,
            UpdateBookingInputAttendeeDefinedLocation20240813Schema,
            UpdateBookingInputAttendeePhoneLocation20240813Schema,
            UpdateBookingInputLinkLocation20240813Schema,
            UpdateBookingInputPhoneLocation20240813Schema,
            UpdateBookingInputIntegrationLocation20240813Schema,
          ])
          .meta({
            description:
              'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateBookingLocationOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidAttendees: t.procedure
    .input(z.object({ bookingUid: z.string() }))
    .output(GetBookingAttendeesOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidAttendees: t.procedure
    .input(
      z.object({
        bookingUid: z.string(),
        name: z.string().meta({ description: 'The name of the attendee.', examples: ['John Doe'] }),
        timeZone: z
          .string()
          .meta({ description: 'The time zone of the attendee.', examples: ['America/New_York'] }),
        phoneNumber: z
          .string()
          .meta({
            description: 'The phone number of the attendee in international format.',
            examples: ['+919876543210'],
          })
          .exactOptional(),
        language: z
          .enum([
            'ar',
            'ca',
            'de',
            'es',
            'eu',
            'he',
            'id',
            'ja',
            'lv',
            'pl',
            'ro',
            'sr',
            'th',
            'vi',
            'az',
            'cs',
            'el',
            'es-419',
            'fi',
            'hr',
            'it',
            'km',
            'nl',
            'pt',
            'ru',
            'sv',
            'tr',
            'zh-CN',
            'bg',
            'da',
            'en',
            'et',
            'fr',
            'hu',
            'iw',
            'ko',
            'no',
            'pt-BR',
            'sk',
            'ta',
            'uk',
            'zh-TW',
            'bn',
          ])
          .default('en')
          .meta({
            description: 'The preferred language of the attendee. Used for booking confirmation.',
            examples: ['it'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email of the attendee.', examples: ['john.doe@example.com'] }),
      }),
    )
    .output(AddAttendeeOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidAttendeesAttendeeId: t.procedure
    .input(z.object({ bookingUid: z.string(), attendeeId: z.number() }))
    .output(GetBookingAttendeeOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BookingsBookingUidAttendeesAttendeeId: t.procedure
    .input(z.object({ bookingUid: z.string(), attendeeId: z.number() }))
    .output(RemoveAttendeeOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidGuests: t.procedure
    .input(
      z.object({
        bookingUid: z.string(),
        guests: z.array(GuestSchema).meta({
          description: 'Array of guests to add to the booking. Maximum 10 guests per request.',
          examples: [
            [
              { email: 'john.doe@example.com', name: 'John Doe', timeZone: 'America/New_York' },
              { email: 'jane.smith@example.com', name: 'Jane Smith' },
            ],
          ],
        }),
      }),
    )
    .output(AddGuestsOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnections: t.procedure.output(ListConnectionsOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CalendarsConnectionsConnectionIdEvents: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        from: z.string().meta({ examples: ['2026-03-01'] }),
        to: z.string().meta({ examples: ['2026-03-31'] }),
        timeZone: z.string().exactOptional(),
        calendarId: z.string().default('primary').exactOptional(),
      }),
    )
    .output(ListUnifiedCalendarEventsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsConnectionsConnectionIdEvents: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        calendarId: z.string().exactOptional(),
        title: z.string().meta({ description: 'Title of the calendar event' }),
        start: CreateEventDateTimeWithZoneSchema.meta({
          description: 'Start date and time with time zone',
        }),
        end: CreateEventDateTimeWithZoneSchema.meta({
          description: 'End date and time with time zone',
        }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description of the event' })
          .exactOptional(),
        attendees: z
          .array(CreateEventAttendeeSchema)
          .meta({ description: 'List of attendees' })
          .exactOptional(),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        eventId: z.string(),
        calendarId: z.string().exactOptional(),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        eventId: z.string(),
        calendarId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        eventId: z.string(),
        calendarId: z.string().exactOptional(),
        start: z
          .object({
            time: z.iso.datetime({ offset: true }).exactOptional(),
            timeZone: z.string().exactOptional(),
          })
          .meta({
            description: 'Start date and time of the calendar event with timezone information',
          })
          .exactOptional(),
        end: z
          .object({
            time: z.iso.datetime({ offset: true }).exactOptional(),
            timeZone: z.string().exactOptional(),
          })
          .meta({
            description: 'End date and time of the calendar event with timezone information',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the calendar event' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Detailed description of the calendar event' })
          .exactOptional(),
        attendees: z
          .array(UpdateCalendarEventAttendeeSchema)
          .nullable()
          .meta({
            description:
              'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
          })
          .exactOptional(),
        status: CalendarEventStatusSchema.nullable()
          .meta({ examples: ['accepted'] })
          .exactOptional(),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnectionsConnectionIdFreebusy: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        from: z.string().meta({ examples: ['2026-03-10'] }),
        to: z.string().meta({ examples: ['2026-03-10'] }),
        timeZone: z.string().exactOptional(),
      }),
    )
    .output(GetBusyTimesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEventsEventUid: t.procedure
    .input(z.object({ calendar: z.literal('google'), eventUid: z.string() }))
    .output(GetUnifiedCalendarEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CalendarsCalendarEventsEventUid: t.procedure
    .input(z.object({ calendar: z.enum(['google', 'office365', 'apple']), eventUid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsCalendarEventsEventUid: t.procedure
    .input(
      z.object({
        calendar: z.literal('google'),
        eventUid: z.string(),
        start: z
          .object({
            time: z.iso.datetime({ offset: true }).exactOptional(),
            timeZone: z.string().exactOptional(),
          })
          .meta({
            description: 'Start date and time of the calendar event with timezone information',
          })
          .exactOptional(),
        end: z
          .object({
            time: z.iso.datetime({ offset: true }).exactOptional(),
            timeZone: z.string().exactOptional(),
          })
          .meta({
            description: 'End date and time of the calendar event with timezone information',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the calendar event' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Detailed description of the calendar event' })
          .exactOptional(),
        attendees: z
          .array(UpdateCalendarEventAttendeeSchema)
          .nullable()
          .meta({
            description:
              'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
          })
          .exactOptional(),
        status: CalendarEventStatusSchema.nullable()
          .meta({ examples: ['accepted'] })
          .exactOptional(),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEventEventUid: t.procedure
    .input(z.object({ calendar: z.literal('google'), eventUid: z.string() }))
    .output(GetUnifiedCalendarEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsCalendarEventEventUid: t.procedure
    .input(
      z.object({
        calendar: z.literal('google'),
        eventUid: z.string(),
        start: z
          .object({
            time: z.iso.datetime({ offset: true }).exactOptional(),
            timeZone: z.string().exactOptional(),
          })
          .meta({
            description: 'Start date and time of the calendar event with timezone information',
          })
          .exactOptional(),
        end: z
          .object({
            time: z.iso.datetime({ offset: true }).exactOptional(),
            timeZone: z.string().exactOptional(),
          })
          .meta({
            description: 'End date and time of the calendar event with timezone information',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the calendar event' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Detailed description of the calendar event' })
          .exactOptional(),
        attendees: z
          .array(UpdateCalendarEventAttendeeSchema)
          .nullable()
          .meta({
            description:
              'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
          })
          .exactOptional(),
        status: CalendarEventStatusSchema.nullable()
          .meta({ examples: ['accepted'] })
          .exactOptional(),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEvents: t.procedure
    .input(
      z.object({
        calendar: z.enum(['google', 'office365', 'apple']),
        from: z.string().meta({ examples: ['2026-03-01'] }),
        to: z.string().meta({ examples: ['2026-03-31'] }),
        timeZone: z.string().exactOptional(),
        calendarId: z.string().default('primary').exactOptional(),
      }),
    )
    .output(ListUnifiedCalendarEventsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarEvents: t.procedure
    .input(
      z.object({
        calendar: z.enum(['google', 'office365', 'apple']),
        title: z.string().meta({ description: 'Title of the calendar event' }),
        start: CreateEventDateTimeWithZoneSchema.meta({
          description: 'Start date and time with time zone',
        }),
        end: CreateEventDateTimeWithZoneSchema.meta({
          description: 'End date and time with time zone',
        }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description of the event' })
          .exactOptional(),
        attendees: z
          .array(CreateEventAttendeeSchema)
          .meta({ description: 'List of attendees' })
          .exactOptional(),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarFreebusy: t.procedure
    .input(
      z.object({
        calendar: z.enum(['google', 'office365', 'apple']),
        from: z.string().meta({ examples: ['2026-03-10'] }),
        to: z.string().meta({ examples: ['2026-03-10'] }),
        timeZone: z.string().exactOptional(),
      }),
    )
    .output(GetBusyTimesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsIcsFeedSave: t.procedure
    .input(CreateIcsFeedInputDtoSchema)
    .output(CreateIcsFeedOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsIcsFeedCheck: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CalendarsBusyTimes: t.procedure
    .input(
      z.object({
        loggedInUsersTz: z
          .string()
          .meta({ examples: ['America/New_York'] })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ examples: ['America/New_York'] })
          .exactOptional(),
        dateFrom: z
          .string()
          .meta({ examples: ['2023-10-01'] })
          .exactOptional(),
        dateTo: z
          .string()
          .meta({ examples: ['2023-10-31'] })
          .exactOptional(),
        credentialId: z.number(),
        externalId: z.string(),
      }),
    )
    .output(GetBusyTimesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Calendars: t.procedure.output(ConnectedCalendarsOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CalendarsCalendarConnect: t.procedure
    .input(
      z.object({
        calendar: z.enum(['office365', 'google']),
        isDryRun: z.boolean(),
        redir: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarSave: t.procedure
    .input(
      z.object({ state: z.string(), code: z.string(), calendar: z.enum(['office365', 'google']) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarCredentials: t.procedure
    .input(z.object({ calendar: z.literal('apple'), username: z.string(), password: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarCheck: t.procedure
    .input(z.object({ calendar: z.enum(['apple', 'google', 'office365']) }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarDisconnect: t.procedure
    .input(
      z.object({
        calendar: z.enum(['apple', 'google', 'office365']),
        id: z
          .int()
          .meta({
            description:
              'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
            examples: [10],
          }),
      }),
    )
    .output(DeletedCalendarCredentialsOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ConferencingAppConnect: t.procedure
    .input(z.object({ app: z.literal('google-meet') }))
    .output(ConferencingAppOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingAppOauthAuthUrl: t.procedure
    .input(
      z.object({
        app: z.enum(['zoom', 'msteams']),
        returnTo: z.string(),
        onErrorReturnTo: z.string(),
      }),
    )
    .output(GetConferencingAppsOauthUrlResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingAppOauthCallback: t.procedure
    .input(z.object({ state: z.string(), app: z.enum(['zoom', 'msteams']), code: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Conferencing: t.procedure.output(ConferencingAppsOutputResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2ConferencingAppDefault: t.procedure
    .input(z.object({ app: z.enum(['google-meet', 'zoom', 'msteams', 'daily-video']) }))
    .output(SetDefaultConferencingAppOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingDefault: t.procedure
    .output(GetDefaultConferencingAppOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ConferencingAppDisconnect: t.procedure
    .input(z.object({ app: z.enum(['google-meet', 'zoom', 'msteams']) }))
    .output(DisconnectConferencingAppOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdUsers: t.procedure
    .input(
      z.object({
        clientId: z.string(),
        limit: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        emails: z
          .array(z.string())
          .meta({ examples: ['?emails=email1@example.com,email2@example.com'] })
          .exactOptional(),
      }),
    )
    .output(GetManagedUsersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdUsers: t.procedure
    .input(
      z.object({
        clientId: z.string(),
        email: z.string().meta({ examples: ['alice@example.com'] }),
        name: z
          .string()
          .meta({
            description: "Managed user's name is used in emails",
            examples: ['Alice Smith'],
          }),
        timeFormat: z
          .union([z.literal(12), z.literal(24)])
          .meta({ description: 'Must be a number 12 or 24', examples: [12] })
          .exactOptional(),
        weekStart: z
          .enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
          .meta({ examples: ['Monday'] })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              "Timezone is used to create user's default schedule from Monday to Friday from 9AM to 5PM. If it is not passed then user does not have\n      a default schedule and it must be created manually via the /schedules endpoint. Until the schedule is created, the user can't access availability atom to set his / her availability nor booked.\n      It will default to Europe/London if not passed.",
            examples: ['America/New_York'],
          })
          .exactOptional(),
        locale: z
          .enum([
            'ar',
            'ca',
            'de',
            'es',
            'eu',
            'he',
            'id',
            'ja',
            'lv',
            'pl',
            'ro',
            'sr',
            'th',
            'vi',
            'az',
            'cs',
            'el',
            'es-419',
            'fi',
            'hr',
            'it',
            'km',
            'nl',
            'pt',
            'ru',
            'sv',
            'tr',
            'zh-CN',
            'bg',
            'da',
            'en',
            'et',
            'fr',
            'hu',
            'iw',
            'ko',
            'no',
            'pt-BR',
            'sk',
            'ta',
            'uk',
            'zh-TW',
            'bn',
          ])
          .meta({ examples: ['en'] })
          .exactOptional(),
        avatarUrl: z
          .string()
          .meta({
            description: "URL of the user's avatar image",
            examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
          })
          .exactOptional(),
        bio: z
          .string()
          .meta({ description: 'Bio', examples: ['I am a bio'] })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
            examples: [{ key: 'value' }],
          })
          .exactOptional(),
      }),
    )
    .output(CreateManagedUserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdUsersUserId: t.procedure
    .input(z.object({ clientId: z.string(), userId: z.number() }))
    .output(GetManagedUserOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdUsersUserId: t.procedure
    .input(z.object({ clientId: z.string(), userId: z.number() }))
    .output(GetManagedUserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientIdUsersUserId: t.procedure
    .input(
      z.object({
        clientId: z.string(),
        userId: z.number(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        timeFormat: z
          .union([z.literal(12), z.literal(24)])
          .meta({ description: 'Must be 12 or 24', examples: [12] })
          .exactOptional(),
        defaultScheduleId: z.number().exactOptional(),
        weekStart: z
          .enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
          .meta({ examples: ['Monday'] })
          .exactOptional(),
        timeZone: z.string().exactOptional(),
        locale: z
          .enum([
            'ar',
            'ca',
            'de',
            'es',
            'eu',
            'he',
            'id',
            'ja',
            'lv',
            'pl',
            'ro',
            'sr',
            'th',
            'vi',
            'az',
            'cs',
            'el',
            'es-419',
            'fi',
            'hr',
            'it',
            'km',
            'nl',
            'pt',
            'ru',
            'sv',
            'tr',
            'zh-CN',
            'bg',
            'da',
            'en',
            'et',
            'fr',
            'hu',
            'iw',
            'ko',
            'no',
            'pt-BR',
            'sk',
            'ta',
            'uk',
            'zh-TW',
            'bn',
          ])
          .meta({ examples: ['en'] })
          .exactOptional(),
        avatarUrl: z
          .string()
          .meta({
            description: "URL of the user's avatar image",
            examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
          })
          .exactOptional(),
        bio: z
          .string()
          .meta({ description: 'Bio', examples: ['I am a bio'] })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
            examples: [{ key: 'value' }],
          })
          .exactOptional(),
      }),
    )
    .output(GetManagedUserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdUsersUserIdForceRefresh: t.procedure
    .input(z.object({ userId: z.number(), clientId: z.string() }))
    .output(KeysResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientIdRefresh: t.procedure
    .input(
      z.object({
        clientId: z.string(),
        refreshToken: z.string().meta({ description: "Managed user's refresh token." }),
      }),
    )
    .output(KeysResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdWebhooks: t.procedure
    .input(
      z.object({
        clientId: z.string(),
        take: z
          .number()
          .min(1)
          .max(250)
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .number()
          .min(0)
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(OAuthClientWebhooksOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdWebhooks: t.procedure
    .input(
      z.object({
        clientId: z.string(),
        payloadTemplate: z
          .string()
          .meta({
            description:
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            examples: [
              '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
            ],
          })
          .exactOptional(),
        active: z.boolean(),
        subscriberUrl: z.string(),
        triggers: z
          .array(
            z.enum([
              'BOOKING_CREATED',
              'BOOKING_PAYMENT_INITIATED',
              'BOOKING_PAID',
              'BOOKING_RESCHEDULED',
              'BOOKING_REQUESTED',
              'BOOKING_CANCELLED',
              'BOOKING_REJECTED',
              'BOOKING_NO_SHOW_UPDATED',
              'FORM_SUBMITTED',
              'MEETING_ENDED',
              'MEETING_STARTED',
              'RECORDING_READY',
              'INSTANT_MEETING',
              'RECORDING_TRANSCRIPTION_GENERATED',
              'OOO_CREATED',
              'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
              'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
              'FORM_SUBMITTED_NO_EVENT',
              'DELEGATION_CREDENTIAL_ERROR',
              'WRONG_ASSIGNMENT_REPORT',
            ]),
          )
          .meta({
            examples: [
              [
                'BOOKING_CREATED',
                'BOOKING_RESCHEDULED',
                'BOOKING_CANCELLED',
                'BOOKING_CONFIRMED',
                'BOOKING_REJECTED',
                'BOOKING_COMPLETED',
                'BOOKING_NO_SHOW',
                'BOOKING_REOPENED',
              ],
            ],
          }),
        secret: z.string().exactOptional(),
        version: z
          .literal('2021-10-20')
          .meta({ description: 'The version of the webhook', examples: ['2021-10-20'] })
          .exactOptional(),
      }),
    )
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdWebhooks: t.procedure
    .input(z.object({ clientId: z.string() }))
    .output(DeleteManyWebhooksOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(z.object({ webhookId: z.string(), clientId: z.string() }))
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(z.object({ webhookId: z.string(), clientId: z.string() }))
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z.string(),
        clientId: z.string(),
        payloadTemplate: z
          .string()
          .meta({
            description:
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            examples: [
              '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
            ],
          })
          .exactOptional(),
        active: z.boolean().exactOptional(),
        subscriberUrl: z.string().exactOptional(),
        triggers: z
          .array(
            z.enum([
              'BOOKING_CREATED',
              'BOOKING_PAYMENT_INITIATED',
              'BOOKING_PAID',
              'BOOKING_RESCHEDULED',
              'BOOKING_REQUESTED',
              'BOOKING_CANCELLED',
              'BOOKING_REJECTED',
              'BOOKING_NO_SHOW_UPDATED',
              'FORM_SUBMITTED',
              'MEETING_ENDED',
              'MEETING_STARTED',
              'RECORDING_READY',
              'INSTANT_MEETING',
              'RECORDING_TRANSCRIPTION_GENERATED',
              'OOO_CREATED',
              'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
              'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
              'FORM_SUBMITTED_NO_EVENT',
              'DELEGATION_CREDENTIAL_ERROR',
              'WRONG_ASSIGNMENT_REPORT',
            ]),
          )
          .meta({
            examples: [
              [
                'BOOKING_CREATED',
                'BOOKING_RESCHEDULED',
                'BOOKING_CANCELLED',
                'BOOKING_CONFIRMED',
                'BOOKING_REJECTED',
                'BOOKING_COMPLETED',
                'BOOKING_NO_SHOW',
                'BOOKING_REOPENED',
              ],
            ],
          })
          .exactOptional(),
        secret: z.string().exactOptional(),
        version: z
          .literal('2021-10-20')
          .meta({ description: 'The version of the webhook', examples: ['2021-10-20'] })
          .exactOptional(),
      }),
    )
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClients: t.procedure.output(GetOAuthClientsResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2OauthClients: t.procedure
    .input(CreateOAuthClientInputSchema)
    .output(CreateOAuthClientResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientId: t.procedure
    .input(z.object({ clientId: z.string() }))
    .output(GetOAuthClientResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientId: t.procedure
    .input(z.object({ clientId: z.string() }))
    .output(GetOAuthClientResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientId: t.procedure
    .input(
      z.object({
        clientId: z.string(),
        logo: z.string().exactOptional(),
        name: z.string().exactOptional(),
        redirectUris: z.array(z.string()).exactOptional(),
        bookingRedirectUri: z.string().exactOptional(),
        bookingCancelRedirectUri: z.string().exactOptional(),
        bookingRescheduleRedirectUri: z.string().exactOptional(),
        areEmailsEnabled: z.boolean().exactOptional(),
        areDefaultEventTypesEnabled: z
          .boolean()
          .meta({
            description:
              'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
          })
          .exactOptional(),
        areCalendarEventsEnabled: z
          .boolean()
          .meta({
            description:
              'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
          })
          .exactOptional(),
      }),
    )
    .output(GetOAuthClientResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2DestinationCalendars: t.procedure
    .input(DestinationCalendarsInputBodyDtoSchema)
    .output(DestinationCalendarsOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypes: t.procedure
    .input(
      z.object({
        username: z.string().exactOptional(),
        eventSlug: z.string().exactOptional(),
        usernames: z.string().exactOptional(),
        orgSlug: z.string().exactOptional(),
        orgId: z.number().exactOptional(),
        sortCreatedAt: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(GetEventTypesOutput20240614Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypes: t.procedure
    .input(CreateEventTypeInput20240614Schema)
    .output(CreateEventTypeOutput20240614Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeId: t.procedure
    .input(z.object({ eventTypeId: z.string() }))
    .output(GetEventTypeOutput20240614Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeId: t.procedure
    .input(z.object({ eventTypeId: z.number() }))
    .output(DeleteEventTypeOutput20240614Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeId: t.procedure
    .input(
      z.object({
        eventTypeId: z.number(),
        lengthInMinutes: z
          .number()
          .meta({ examples: [60] })
          .exactOptional(),
        lengthInMinutesOptions: z
          .array(z.string())
          .meta({
            description:
              'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
            examples: [[15, 30, 60]],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Learn the secrets of masterchief!'] })
          .exactOptional(),
        slug: z
          .string()
          .meta({ examples: ['learn-the-secrets-of-masterchief'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            examples: [
              'Discover the culinary wonders of the Argentina by making the best flan ever!',
            ],
          })
          .exactOptional(),
        bookingFields: z
          .array(
            z.xor([
              NameDefaultFieldInput20240614Schema,
              EmailDefaultFieldInput20240614Schema,
              TitleDefaultFieldInput20240614Schema,
              LocationDefaultFieldInput20240614Schema,
              NotesDefaultFieldInput20240614Schema,
              GuestsDefaultFieldInput20240614Schema,
              RescheduleReasonDefaultFieldInput20240614Schema,
              PhoneFieldInput20240614Schema,
              AddressFieldInput20240614Schema,
              TextFieldInput20240614Schema,
              NumberFieldInput20240614Schema,
              TextAreaFieldInput20240614Schema,
              SelectFieldInput20240614Schema,
              MultiSelectFieldInput20240614Schema,
              MultiEmailFieldInput20240614Schema,
              CheckboxGroupFieldInput20240614Schema,
              RadioGroupFieldInput20240614Schema,
              BooleanFieldInput20240614Schema,
            ]),
          )
          .meta({
            description:
              'Complete set of booking form fields. This array replaces all existing booking fields. To modify existing fields, first fetch the current event type, then include all desired fields in this array. Sending only one field will remove all other custom fields, keeping only default fields plus the provided one.',
          })
          .exactOptional(),
        disableGuests: z
          .boolean()
          .meta({
            description: "If true, person booking this event can't add guests via their emails.",
          })
          .exactOptional(),
        slotInterval: z
          .number()
          .meta({
            description:
              'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
          })
          .exactOptional(),
        minimumBookingNotice: z
          .number()
          .meta({
            description: 'Minimum number of minutes before the event that a booking can be made.',
          })
          .exactOptional(),
        beforeEventBuffer: z
          .number()
          .meta({
            description:
              'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
          })
          .exactOptional(),
        afterEventBuffer: z
          .number()
          .meta({
            description:
              'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
          })
          .exactOptional(),
        scheduleId: z
          .number()
          .meta({
            description:
              "If you want that this event has different schedule than user's default one you can specify it here.",
          })
          .exactOptional(),
        bookingLimitsCount: z
          .xor([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema])
          .meta({ description: 'Limit how many times this event can be booked' })
          .exactOptional(),
        bookerActiveBookingsLimit: z
          .xor([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema])
          .meta({
            description:
              'Limit the number of active bookings a booker can make for this event type.',
          })
          .exactOptional(),
        onlyShowFirstAvailableSlot: z
          .boolean()
          .meta({
            description:
              'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
          })
          .exactOptional(),
        bookingLimitsDuration: z
          .xor([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema])
          .meta({ description: 'Limit total amount of time that this event can be booked' })
          .exactOptional(),
        bookingWindow: z
          .xor([
            BusinessDaysWindow20240614Schema,
            CalendarDaysWindow20240614Schema,
            RangeWindow20240614Schema,
            Disabled20240614Schema,
          ])
          .meta({ description: 'Limit how far in the future this event can be booked' })
          .exactOptional(),
        offsetStart: z
          .number()
          .meta({
            description: 'Offset timeslots shown to bookers by a specified number of minutes',
          })
          .exactOptional(),
        bookerLayouts: BookerLayouts20240614Schema.meta({
          description:
            'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
        }).exactOptional(),
        confirmationPolicy: z
          .xor([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema])
          .meta({
            description:
              'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
          })
          .exactOptional(),
        recurrence: z
          .xor([Recurrence20240614Schema, Disabled20240614Schema])
          .meta({ description: 'Create a recurring event type.' })
          .exactOptional(),
        requiresBookerEmailVerification: z.boolean().exactOptional(),
        hideCalendarNotes: z.boolean().exactOptional(),
        lockTimeZoneToggleOnBookingPage: z.boolean().exactOptional(),
        color: EventTypeColor20240614Schema.exactOptional(),
        seats: z
          .xor([Seats20240614Schema, Disabled20240614Schema])
          .meta({ description: 'Create an event type with multiple seats.' })
          .exactOptional(),
        customName: z
          .string()
          .meta({
            description:
              'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
            examples: ['{Event type title} between {Organiser} and {Scheduler}'],
          })
          .exactOptional(),
        destinationCalendar: DestinationCalendar20240614Schema.exactOptional(),
        useDestinationCalendarEmail: z.boolean().exactOptional(),
        hideCalendarEventDetails: z.boolean().exactOptional(),
        successRedirectUrl: z
          .string()
          .meta({
            description:
              'A valid URL where the booker will redirect to, once the booking is completed successfully',
            examples: ['https://masterchief.com/argentina/flan/video/9129412'],
          })
          .exactOptional(),
        hideOrganizerEmail: z
          .boolean()
          .meta({
            description:
              "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
          })
          .exactOptional(),
        calVideoSettings: CalVideoSettingsSchema.meta({
          description: 'Cal video settings for the event type',
        }).exactOptional(),
        hidden: z.boolean().exactOptional(),
        bookingRequiresAuthentication: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
          })
          .exactOptional(),
        disableCancelling: DisableCancelling20240614Schema.meta({
          description: 'Settings for disabling cancelling of this event type.',
          examples: [{ disabled: true }],
        }).exactOptional(),
        disableRescheduling: DisableRescheduling20240614Schema.meta({
          description:
            'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
          examples: [{ disabled: false, minutesBefore: 60 }],
        }).exactOptional(),
        interfaceLanguage: z
          .enum([
            '',
            'en',
            'ar',
            'az',
            'bg',
            'bn',
            'ca',
            'cs',
            'da',
            'de',
            'el',
            'es',
            'es-419',
            'eu',
            'et',
            'fi',
            'fr',
            'he',
            'hu',
            'it',
            'ja',
            'km',
            'ko',
            'nl',
            'no',
            'pl',
            'pt-BR',
            'pt',
            'ro',
            'ru',
            'sk-SK',
            'sr',
            'sv',
            'tr',
            'uk',
            'vi',
            'zh-CN',
            'zh-TW',
          ])
          .meta({
            description:
              "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
          })
          .exactOptional(),
        allowReschedulingPastBookings: z
          .boolean()
          .default(false)
          .meta({ description: 'Enabling this option allows for past events to be rescheduled.' })
          .exactOptional(),
        allowReschedulingCancelledBookings: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
          })
          .exactOptional(),
        showOptimizedSlots: z
          .boolean()
          .default(false)
          .meta({ description: 'Arrange time slots to optimize availability.' })
          .exactOptional(),
        locations: z
          .array(
            z.xor([
              InputAddressLocation20240614Schema,
              InputLinkLocation20240614Schema,
              InputIntegrationLocation20240614Schema,
              InputPhoneLocation20240614Schema,
              InputAttendeeAddressLocation20240614Schema,
              InputAttendeePhoneLocation20240614Schema,
              InputAttendeeDefinedLocation20240614Schema,
            ]),
          )
          .meta({
            description:
              'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateEventTypeOutput20240614Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(
      z.object({
        eventTypeId: z.number(),
        take: z
          .number()
          .min(1)
          .max(250)
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .number()
          .min(0)
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(EventTypeWebhooksOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(
      z.object({
        eventTypeId: z.number(),
        payloadTemplate: z
          .string()
          .meta({
            description:
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            examples: [
              '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
            ],
          })
          .exactOptional(),
        active: z.boolean(),
        subscriberUrl: z.string(),
        triggers: z
          .array(
            z.enum([
              'BOOKING_CREATED',
              'BOOKING_PAYMENT_INITIATED',
              'BOOKING_PAID',
              'BOOKING_RESCHEDULED',
              'BOOKING_REQUESTED',
              'BOOKING_CANCELLED',
              'BOOKING_REJECTED',
              'BOOKING_NO_SHOW_UPDATED',
              'FORM_SUBMITTED',
              'MEETING_ENDED',
              'MEETING_STARTED',
              'RECORDING_READY',
              'INSTANT_MEETING',
              'RECORDING_TRANSCRIPTION_GENERATED',
              'OOO_CREATED',
              'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
              'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
              'FORM_SUBMITTED_NO_EVENT',
              'DELEGATION_CREDENTIAL_ERROR',
              'WRONG_ASSIGNMENT_REPORT',
            ]),
          )
          .meta({
            examples: [
              [
                'BOOKING_CREATED',
                'BOOKING_RESCHEDULED',
                'BOOKING_CANCELLED',
                'BOOKING_CONFIRMED',
                'BOOKING_REJECTED',
                'BOOKING_COMPLETED',
                'BOOKING_NO_SHOW',
                'BOOKING_REOPENED',
              ],
            ],
          }),
        secret: z.string().exactOptional(),
        version: z
          .literal('2021-10-20')
          .meta({ description: 'The version of the webhook', examples: ['2021-10-20'] })
          .exactOptional(),
      }),
    )
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(z.object({ eventTypeId: z.number() }))
    .output(DeleteManyWebhooksOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(z.object({ webhookId: z.string(), eventTypeId: z.number() }))
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(z.object({ webhookId: z.string(), eventTypeId: z.number() }))
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z.string(),
        eventTypeId: z.number(),
        payloadTemplate: z
          .string()
          .meta({
            description:
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            examples: [
              '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
            ],
          })
          .exactOptional(),
        active: z.boolean().exactOptional(),
        subscriberUrl: z.string().exactOptional(),
        triggers: z
          .array(
            z.enum([
              'BOOKING_CREATED',
              'BOOKING_PAYMENT_INITIATED',
              'BOOKING_PAID',
              'BOOKING_RESCHEDULED',
              'BOOKING_REQUESTED',
              'BOOKING_CANCELLED',
              'BOOKING_REJECTED',
              'BOOKING_NO_SHOW_UPDATED',
              'FORM_SUBMITTED',
              'MEETING_ENDED',
              'MEETING_STARTED',
              'RECORDING_READY',
              'INSTANT_MEETING',
              'RECORDING_TRANSCRIPTION_GENERATED',
              'OOO_CREATED',
              'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
              'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
              'FORM_SUBMITTED_NO_EVENT',
              'DELEGATION_CREDENTIAL_ERROR',
              'WRONG_ASSIGNMENT_REPORT',
            ]),
          )
          .meta({
            examples: [
              [
                'BOOKING_CREATED',
                'BOOKING_RESCHEDULED',
                'BOOKING_CANCELLED',
                'BOOKING_CONFIRMED',
                'BOOKING_REJECTED',
                'BOOKING_COMPLETED',
                'BOOKING_NO_SHOW',
                'BOOKING_REOPENED',
              ],
            ],
          })
          .exactOptional(),
        secret: z.string().exactOptional(),
        version: z
          .literal('2021-10-20')
          .meta({ description: 'The version of the webhook', examples: ['2021-10-20'] })
          .exactOptional(),
      }),
    )
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdPrivateLinks: t.procedure
    .input(z.object({ eventTypeId: z.number() }))
    .output(GetPrivateLinksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypesEventTypeIdPrivateLinks: t.procedure
    .input(
      z.object({
        eventTypeId: z.number(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Expiration date for time-based links',
            examples: ['2024-12-31T23:59:59.000Z'],
          })
          .exactOptional(),
        maxUsageCount: z
          .number()
          .min(1)
          .default(1)
          .meta({
            description:
              'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
            examples: [10],
          })
          .exactOptional(),
      }),
    )
    .output(CreatePrivateLinkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdPrivateLinksLinkId: t.procedure
    .input(z.object({ eventTypeId: z.number(), linkId: z.string() }))
    .output(DeletePrivateLinkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeIdPrivateLinksLinkId: t.procedure
    .input(
      z.object({
        eventTypeId: z.number(),
        linkId: z.string(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'New expiration date for time-based links',
            examples: ['2024-12-31T23:59:59.000Z'],
          })
          .exactOptional(),
        maxUsageCount: z
          .number()
          .min(1)
          .meta({ description: 'New maximum number of times the link can be used', examples: [10] })
          .exactOptional(),
      }),
    )
    .output(UpdatePrivateLinkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Me: t.procedure.output(GetMeOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2Me: t.procedure
    .input(UpdateManagedUserInputSchema)
    .output(UpdateMeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AuthOauth2ClientsClientId: t.procedure
    .input(z.object({ clientId: z.string() }))
    .output(OAuth2ClientResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AuthOauth2Token: t.procedure
    .input(
      z.xor([
        OAuth2ExchangeConfidentialInputSchema,
        OAuth2ExchangePublicInputSchema,
        OAuth2RefreshConfidentialInputSchema,
        OAuth2RefreshPublicInputSchema,
      ]),
    )
    .output(OAuth2TokensDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Schedules: t.procedure.output(GetSchedulesOutput20240611Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2Schedules: t.procedure
    .input(CreateScheduleInput20240611Schema)
    .output(CreateScheduleOutput20240611Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SchedulesDefault: t.procedure.output(GetDefaultScheduleOutput20240611Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2SchedulesScheduleId: t.procedure
    .input(z.object({ scheduleId: z.number() }))
    .output(GetScheduleOutput20240611Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SchedulesScheduleId: t.procedure
    .input(z.object({ scheduleId: z.number() }))
    .output(DeleteScheduleOutput20240611Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SchedulesScheduleId: t.procedure
    .input(
      z.object({
        scheduleId: z.string(),
        name: z
          .string()
          .meta({ examples: ['One-on-one coaching'] })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ examples: ['Europe/Rome'] })
          .exactOptional(),
        availability: z
          .array(ScheduleAvailabilityInput20240611Schema)
          .meta({
            examples: [[{ days: ['Monday', 'Tuesday'], startTime: '09:00', endTime: '10:00' }]],
          })
          .exactOptional(),
        isDefault: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        overrides: z
          .array(ScheduleOverrideInput20240611Schema)
          .meta({ examples: [[{ date: '2024-05-20', startTime: '12:00', endTime: '14:00' }]] })
          .exactOptional(),
      }),
    )
    .output(UpdateScheduleOutput20240611Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SelectedCalendars: t.procedure
    .input(SelectedCalendarsInputDtoSchema)
    .output(SelectedCalendarOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SelectedCalendars: t.procedure
    .input(
      z.object({
        integration: z.string(),
        externalId: z.string(),
        credentialId: z.string(),
        delegationCredentialId: z.string().exactOptional(),
      }),
    )
    .output(SelectedCalendarOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Slots: t.procedure
    .input(
      z.object({
        bookingUidToReschedule: z
          .string()
          .meta({ examples: ['abc123def456'] })
          .exactOptional(),
        start: z.string().meta({ examples: ['2050-09-05'] }),
        end: z.string().meta({ examples: ['2050-09-06'] }),
        organizationSlug: z
          .string()
          .meta({ examples: ['org-slug'] })
          .exactOptional(),
        teamSlug: z
          .string()
          .meta({ examples: ['team-slug'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['bob'] })
          .exactOptional(),
        eventTypeSlug: z
          .string()
          .meta({ examples: ['event-type-slug'] })
          .exactOptional(),
        eventTypeId: z
          .number()
          .meta({ examples: ['100'] })
          .exactOptional(),
        usernames: z
          .string()
          .meta({ examples: ['alice,bob'] })
          .exactOptional(),
        format: z
          .string()
          .meta({ examples: ['range'] })
          .exactOptional(),
        duration: z
          .number()
          .meta({ examples: ['60'] })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ examples: ['Europe/Rome'] })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z
          .record(z.string(), z.array(z.string()))
          .meta({
            examples: [
              {
                status: 'success',
                data: {
                  '2050-09-05': [
                    { start: '2050-09-05T09:00:00.000+02:00' },
                    { start: '2050-09-05T10:00:00.000+02:00' },
                  ],
                  '2050-09-06': [
                    { start: '2050-09-06T09:00:00.000+02:00' },
                    { start: '2050-09-06T10:00:00.000+02:00' },
                  ],
                },
              },
            ],
          }),
        z
          .record(
            z.string(),
            z.array(
              z.object({ start: z.string().exactOptional(), end: z.string().exactOptional() }),
            ),
          )
          .meta({
            examples: [
              {
                status: 'success',
                data: {
                  '2050-09-05': [
                    {
                      start: '2050-09-05T09:00:00.000+02:00',
                      end: '2050-09-05T10:00:00.000+02:00',
                    },
                    {
                      start: '2050-09-05T10:00:00.000+02:00',
                      end: '2050-09-05T11:00:00.000+02:00',
                    },
                  ],
                  '2050-09-06': [
                    {
                      start: '2050-09-06T09:00:00.000+02:00',
                      end: '2050-09-06T10:00:00.000+02:00',
                    },
                    {
                      start: '2050-09-06T10:00:00.000+02:00',
                      end: '2050-09-06T11:00:00.000+02:00',
                    },
                  ],
                },
              },
            ],
          }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SlotsReservations: t.procedure
    .input(ReserveSlotInput20240904Schema)
    .output(ReserveSlotOutputResponse20240904Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SlotsReservationsUid: t.procedure
    .input(z.object({ uid: z.string() }))
    .output(GetReservedSlotOutput20240904Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SlotsReservationsUid: t.procedure
    .input(z.object({ uid: z.string() }))
    .output(z.object({}).meta({ examples: [{ status: 'success' }] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SlotsReservationsUid: t.procedure
    .input(
      z.object({
        uid: z.string(),
        eventTypeId: z
          .number()
          .meta({
            description: 'The ID of the event type for which slot should be reserved.',
            examples: [1],
          }),
        slotStart: z
          .string()
          .meta({
            description: 'ISO 8601 datestring in UTC timezone representing available slot.',
            examples: ['2024-09-04T09:00:00Z'],
          }),
        slotDuration: z
          .number()
          .meta({
            description:
              "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
            examples: ['30'],
          })
          .exactOptional(),
        reservationDuration: z
          .number()
          .meta({
            description:
              'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret).\n      \n      For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
            examples: [5],
          })
          .exactOptional(),
      }),
    )
    .output(ReserveSlotOutputResponse20240904Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StripeConnect: t.procedure.output(StripConnectOutputResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2StripeSave: t.procedure
    .input(z.object({ state: z.string(), code: z.string() }))
    .output(StripCredentialsSaveOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StripeCheck: t.procedure.output(StripCredentialsCheckOutputResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2VerifiedResourcesEmailsVerificationCodeRequest: t.procedure
    .input(RequestEmailVerificationInputSchema)
    .output(RequestEmailVerificationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesPhonesVerificationCodeRequest: t.procedure
    .input(RequestPhoneVerificationInputSchema)
    .output(RequestPhoneVerificationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesEmailsVerificationCodeVerify: t.procedure
    .input(VerifyEmailInputSchema)
    .output(UserVerifiedEmailOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesPhonesVerificationCodeVerify: t.procedure
    .input(VerifyPhoneInputSchema)
    .output(UserVerifiedPhoneOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesEmails: t.procedure
    .input(
      z.object({
        take: z
          .number()
          .min(1)
          .max(250)
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .number()
          .min(0)
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(UserVerifiedEmailsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesPhones: t.procedure
    .input(
      z.object({
        take: z
          .number()
          .min(1)
          .max(250)
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .number()
          .min(0)
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(UserVerifiedPhonesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesEmailsId: t.procedure
    .input(z.object({ id: z.number() }))
    .output(UserVerifiedEmailOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesPhonesId: t.procedure
    .input(z.object({ id: z.number() }))
    .output(UserVerifiedPhoneOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(
      z.object({
        take: z
          .number()
          .min(1)
          .max(250)
          .default(250)
          .meta({ examples: [25] })
          .exactOptional(),
        skip: z
          .number()
          .min(0)
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(UserWebhooksOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
    .input(CreateWebhookInputDtoSchema)
    .output(UserWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(z.object({ webhookId: z.string() }))
    .output(UserWebhookOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(z.object({ webhookId: z.string() }))
    .output(UserWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z.string(),
        payloadTemplate: z
          .string()
          .meta({
            description:
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            examples: [
              '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
            ],
          })
          .exactOptional(),
        active: z.boolean().exactOptional(),
        subscriberUrl: z.string().exactOptional(),
        triggers: z
          .array(
            z.enum([
              'BOOKING_CREATED',
              'BOOKING_PAYMENT_INITIATED',
              'BOOKING_PAID',
              'BOOKING_RESCHEDULED',
              'BOOKING_REQUESTED',
              'BOOKING_CANCELLED',
              'BOOKING_REJECTED',
              'BOOKING_NO_SHOW_UPDATED',
              'FORM_SUBMITTED',
              'MEETING_ENDED',
              'MEETING_STARTED',
              'RECORDING_READY',
              'INSTANT_MEETING',
              'RECORDING_TRANSCRIPTION_GENERATED',
              'OOO_CREATED',
              'AFTER_HOSTS_CAL_VIDEO_NO_SHOW',
              'AFTER_GUESTS_CAL_VIDEO_NO_SHOW',
              'FORM_SUBMITTED_NO_EVENT',
              'DELEGATION_CREDENTIAL_ERROR',
              'WRONG_ASSIGNMENT_REPORT',
            ]),
          )
          .meta({
            examples: [
              [
                'BOOKING_CREATED',
                'BOOKING_RESCHEDULED',
                'BOOKING_CANCELLED',
                'BOOKING_CONFIRMED',
                'BOOKING_REJECTED',
                'BOOKING_COMPLETED',
                'BOOKING_NO_SHOW',
                'BOOKING_REOPENED',
              ],
            ],
          })
          .exactOptional(),
        secret: z.string().exactOptional(),
        version: z
          .literal('2021-10-20')
          .meta({ description: 'The version of the webhook', examples: ['2021-10-20'] })
          .exactOptional(),
      }),
    )
    .output(UserWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
