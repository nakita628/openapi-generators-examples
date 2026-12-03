import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        status: v.optional(
          v.pipe(
            v.array(v.picklist(['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed'])),
            v.metadata({ examples: ['?status=upcoming,past'] }),
          ),
        ),
        attendeeEmail: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['example@domain.com'] })),
        ),
        attendeeName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John Doe'] }))),
        bookingUid: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2NtaeaVcKfpmSZ4CthFdfk'] })),
        ),
        eventTypeIds: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['?eventTypeIds=100,200'] })),
        ),
        eventTypeId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['?eventTypeId=100'] }))),
        teamsIds: v.optional(v.pipe(v.string(), v.metadata({ examples: ['?teamIds=50,60'] }))),
        teamId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['?teamId=50'] }))),
        afterStart: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['?afterStart=2025-03-07T10:00:00.000Z'] })),
        ),
        beforeEnd: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['?beforeEnd=2025-03-07T11:00:00.000Z'] })),
        ),
        afterCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['?afterCreatedAt=2025-03-07T10:00:00.000Z'] }),
          ),
        ),
        beforeCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['?beforeCreatedAt=2025-03-14T11:00:00.000Z'] }),
          ),
        ),
        afterUpdatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['?afterUpdatedAt=2025-03-07T10:00:00.000Z'] }),
          ),
        ),
        beforeUpdatedAt: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['?beforeUpdatedAt=2025-03-14T11:00:00.000Z'] }),
          ),
        ),
        sortStart: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.metadata({ examples: ['?sortStart=asc OR ?sortStart=desc'] }),
          ),
        ),
        sortEnd: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.metadata({ examples: ['?sortEnd=asc OR ?sortEnd=desc'] }),
          ),
        ),
        sortCreated: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.metadata({ examples: ['?sortCreated=asc OR ?sortCreated=desc'] }),
          ),
        ),
        sortUpdatedAt: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.metadata({ examples: ['?sortUpdated=asc OR ?sortUpdated=desc'] }),
          ),
        ),
        take: v.pipe(v.optional(v.number(), 100), v.metadata({ examples: [10] })),
        skip: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [0] })),
      }),
    )
    .output(GetBookingsOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Bookings: t.procedure
    .input(v.union([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]))
    .output(CreateBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBySeatSeatUid: t.procedure
    .input(v.object({ seatUid: v.string() }))
    .output(GetBookingOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUid: t.procedure
    .input(v.object({ bookingUid: v.string() }))
    .output(GetBookingOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidRecordings: t.procedure
    .input(v.object({ bookingUid: v.string() }))
    .output(GetBookingRecordingsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidTranscripts: t.procedure
    .input(v.object({ bookingUid: v.string() }))
    .output(GetBookingTranscriptsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReschedule: t.procedure
    .input(
      v.object({
        bookingUid: v.string(),
        body: v.union([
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
      v.object({
        bookingUid: v.string(),
        body: v.union([CancelBookingInput20240813Schema, CancelSeatedBookingInput20240813Schema]),
      }),
    )
    .output(CancelBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidMarkAbsent: t.procedure
    .input(
      v.object({
        bookingUid: v.string(),
        host: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the host was absent'),
            v.metadata({ examples: [false] }),
          ),
        ),
        attendees: v.optional(v.array(MarkAbsentAttendeeSchema)),
      }),
    )
    .output(MarkAbsentBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReassign: t.procedure
    .input(v.object({ bookingUid: v.string() }))
    .output(ReassignBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReassignUserId: t.procedure
    .input(
      v.object({
        bookingUid: v.string(),
        userId: v.number(),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('Reason for reassigning the booking'),
            v.metadata({ examples: ['Host has to take another call'] }),
          ),
        ),
      }),
    )
    .output(ReassignBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidConfirm: t.procedure
    .input(v.object({ bookingUid: v.string() }))
    .output(GetBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidDecline: t.procedure
    .input(
      v.object({
        bookingUid: v.string(),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('Reason for declining a booking that requires a confirmation'),
            v.metadata({ examples: ['Host has to take another call'] }),
          ),
        ),
      }),
    )
    .output(GetBookingOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidCalendarLinks: t.procedure
    .input(v.object({ bookingUid: v.string() }))
    .output(CalendarLinksOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidReferences: t.procedure
    .input(
      v.object({
        bookingUid: v.string(),
        type: v.optional(
          v.pipe(
            v.picklist([
              'google_calendar',
              'office365_calendar',
              'daily_video',
              'google_video',
              'office365_video',
              'zoom_video',
            ]),
            v.metadata({ examples: ['google_calendar'] }),
          ),
        ),
      }),
    )
    .output(BookingReferencesOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidConferencingSessions: t.procedure
    .input(v.object({ bookingUid: v.string() }))
    .output(GetBookingVideoSessionsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2BookingsBookingUidLocation: t.procedure
    .input(
      v.object({
        bookingUid: v.string(),
        location: v.optional(
          v.pipe(
            v.union([
              UpdateInputAddressLocation20240813Schema,
              UpdateBookingInputAttendeeAddressLocation20240813Schema,
              UpdateBookingInputAttendeeDefinedLocation20240813Schema,
              UpdateBookingInputAttendeePhoneLocation20240813Schema,
              UpdateBookingInputLinkLocation20240813Schema,
              UpdateBookingInputPhoneLocation20240813Schema,
              UpdateBookingInputIntegrationLocation20240813Schema,
            ]),
            v.description(
              'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateBookingLocationOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidAttendees: t.procedure
    .input(v.object({ bookingUid: v.string() }))
    .output(GetBookingAttendeesOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidAttendees: t.procedure
    .input(
      v.object({
        bookingUid: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the attendee.'),
          v.metadata({ examples: ['John Doe'] }),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description('The time zone of the attendee.'),
          v.metadata({ examples: ['America/New_York'] }),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The phone number of the attendee in international format.'),
            v.metadata({ examples: ['+919876543210'] }),
          ),
        ),
        language: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'en',
          ),
          v.description('The preferred language of the attendee. Used for booking confirmation.'),
          v.metadata({ examples: ['it'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email of the attendee.'),
          v.metadata({ examples: ['john.doe@example.com'] }),
        ),
      }),
    )
    .output(AddAttendeeOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidAttendeesAttendeeId: t.procedure
    .input(v.object({ bookingUid: v.string(), attendeeId: v.number() }))
    .output(GetBookingAttendeeOutput20240813Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BookingsBookingUidAttendeesAttendeeId: t.procedure
    .input(v.object({ bookingUid: v.string(), attendeeId: v.number() }))
    .output(RemoveAttendeeOutput20240813Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidGuests: t.procedure
    .input(
      v.object({
        bookingUid: v.string(),
        guests: v.pipe(
          v.array(GuestSchema),
          v.description('Array of guests to add to the booking. Maximum 10 guests per request.'),
          v.metadata({
            examples: [
              [
                { email: 'john.doe@example.com', name: 'John Doe', timeZone: 'America/New_York' },
                { email: 'jane.smith@example.com', name: 'Jane Smith' },
              ],
            ],
          }),
        ),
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
      v.object({
        connectionId: v.string(),
        from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-01'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-31'] })),
        timeZone: v.optional(v.string()),
        calendarId: v.optional(v.string(), 'primary'),
      }),
    )
    .output(ListUnifiedCalendarEventsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsConnectionsConnectionIdEvents: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        calendarId: v.optional(v.string()),
        title: v.pipe(v.string(), v.description('Title of the calendar event')),
        start: v.pipe(
          CreateEventDateTimeWithZoneSchema,
          v.description('Start date and time with time zone'),
        ),
        end: v.pipe(
          CreateEventDateTimeWithZoneSchema,
          v.description('End date and time with time zone'),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Description of the event')),
        ),
        attendees: v.optional(
          v.pipe(v.array(CreateEventAttendeeSchema), v.description('List of attendees')),
        ),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        eventId: v.string(),
        calendarId: v.optional(v.string()),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        eventId: v.string(),
        calendarId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        eventId: v.string(),
        calendarId: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.partial(
              v.object({
                time: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                timeZone: v.string(),
              }),
            ),
            v.description('Start date and time of the calendar event with timezone information'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.partial(
              v.object({
                time: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                timeZone: v.string(),
              }),
            ),
            v.description('End date and time of the calendar event with timezone information'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the calendar event'))),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Detailed description of the calendar event'),
          ),
        ),
        attendees: v.optional(
          v.pipe(
            v.nullable(v.array(UpdateCalendarEventAttendeeSchema)),
            v.description(
              'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(v.nullable(CalendarEventStatusSchema), v.metadata({ examples: ['accepted'] })),
        ),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnectionsConnectionIdFreebusy: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
        timeZone: v.optional(v.string()),
      }),
    )
    .output(GetBusyTimesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEventsEventUid: t.procedure
    .input(v.object({ calendar: v.literal('google'), eventUid: v.string() }))
    .output(GetUnifiedCalendarEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CalendarsCalendarEventsEventUid: t.procedure
    .input(
      v.object({ calendar: v.picklist(['google', 'office365', 'apple']), eventUid: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsCalendarEventsEventUid: t.procedure
    .input(
      v.object({
        calendar: v.literal('google'),
        eventUid: v.string(),
        start: v.optional(
          v.pipe(
            v.partial(
              v.object({
                time: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                timeZone: v.string(),
              }),
            ),
            v.description('Start date and time of the calendar event with timezone information'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.partial(
              v.object({
                time: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                timeZone: v.string(),
              }),
            ),
            v.description('End date and time of the calendar event with timezone information'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the calendar event'))),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Detailed description of the calendar event'),
          ),
        ),
        attendees: v.optional(
          v.pipe(
            v.nullable(v.array(UpdateCalendarEventAttendeeSchema)),
            v.description(
              'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(v.nullable(CalendarEventStatusSchema), v.metadata({ examples: ['accepted'] })),
        ),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEventEventUid: t.procedure
    .input(v.object({ calendar: v.literal('google'), eventUid: v.string() }))
    .output(GetUnifiedCalendarEventOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsCalendarEventEventUid: t.procedure
    .input(
      v.object({
        calendar: v.literal('google'),
        eventUid: v.string(),
        start: v.optional(
          v.pipe(
            v.partial(
              v.object({
                time: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                timeZone: v.string(),
              }),
            ),
            v.description('Start date and time of the calendar event with timezone information'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.partial(
              v.object({
                time: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                timeZone: v.string(),
              }),
            ),
            v.description('End date and time of the calendar event with timezone information'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the calendar event'))),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Detailed description of the calendar event'),
          ),
        ),
        attendees: v.optional(
          v.pipe(
            v.nullable(v.array(UpdateCalendarEventAttendeeSchema)),
            v.description(
              'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(v.nullable(CalendarEventStatusSchema), v.metadata({ examples: ['accepted'] })),
        ),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEvents: t.procedure
    .input(
      v.object({
        calendar: v.picklist(['google', 'office365', 'apple']),
        from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-01'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-31'] })),
        timeZone: v.optional(v.string()),
        calendarId: v.optional(v.string(), 'primary'),
      }),
    )
    .output(ListUnifiedCalendarEventsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarEvents: t.procedure
    .input(
      v.object({
        calendar: v.picklist(['google', 'office365', 'apple']),
        title: v.pipe(v.string(), v.description('Title of the calendar event')),
        start: v.pipe(
          CreateEventDateTimeWithZoneSchema,
          v.description('Start date and time with time zone'),
        ),
        end: v.pipe(
          CreateEventDateTimeWithZoneSchema,
          v.description('End date and time with time zone'),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Description of the event')),
        ),
        attendees: v.optional(
          v.pipe(v.array(CreateEventAttendeeSchema), v.description('List of attendees')),
        ),
      }),
    )
    .output(GetUnifiedCalendarEventOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarFreebusy: t.procedure
    .input(
      v.object({
        calendar: v.picklist(['google', 'office365', 'apple']),
        from: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['2026-03-10'] })),
        timeZone: v.optional(v.string()),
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
  getV2CalendarsIcsFeedCheck: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CalendarsBusyTimes: t.procedure
    .input(
      v.object({
        loggedInUsersTz: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] })),
        ),
        timeZone: v.optional(v.pipe(v.string(), v.metadata({ examples: ['America/New_York'] }))),
        dateFrom: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-10-01'] }))),
        dateTo: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-10-31'] }))),
        credentialId: v.number(),
        externalId: v.string(),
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
      v.object({
        calendar: v.picklist(['office365', 'google']),
        isDryRun: v.boolean(),
        redir: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarSave: t.procedure
    .input(
      v.object({
        state: v.string(),
        code: v.string(),
        calendar: v.picklist(['office365', 'google']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarCredentials: t.procedure
    .input(v.object({ calendar: v.literal('apple'), username: v.string(), password: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarCheck: t.procedure
    .input(v.object({ calendar: v.picklist(['apple', 'google', 'office365']) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarDisconnect: t.procedure
    .input(
      v.object({
        calendar: v.picklist(['apple', 'google', 'office365']),
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
          ),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(DeletedCalendarCredentialsOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ConferencingAppConnect: t.procedure
    .input(v.object({ app: v.literal('google-meet') }))
    .output(ConferencingAppOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingAppOauthAuthUrl: t.procedure
    .input(
      v.object({
        app: v.picklist(['zoom', 'msteams']),
        returnTo: v.string(),
        onErrorReturnTo: v.string(),
      }),
    )
    .output(GetConferencingAppsOauthUrlResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingAppOauthCallback: t.procedure
    .input(v.object({ state: v.string(), app: v.picklist(['zoom', 'msteams']), code: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Conferencing: t.procedure.output(ConferencingAppsOutputResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2ConferencingAppDefault: t.procedure
    .input(v.object({ app: v.picklist(['google-meet', 'zoom', 'msteams', 'daily-video']) }))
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
    .input(v.object({ app: v.picklist(['google-meet', 'zoom', 'msteams']) }))
    .output(DisconnectConferencingAppOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdUsers: t.procedure
    .input(
      v.object({
        clientId: v.string(),
        limit: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        offset: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        emails: v.optional(
          v.pipe(
            v.array(v.string()),
            v.metadata({ examples: ['?emails=email1@example.com,email2@example.com'] }),
          ),
        ),
      }),
    )
    .output(GetManagedUsersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdUsers: t.procedure
    .input(
      v.object({
        clientId: v.string(),
        email: v.pipe(v.string(), v.metadata({ examples: ['alice@example.com'] })),
        name: v.pipe(
          v.string(),
          v.description("Managed user's name is used in emails"),
          v.metadata({ examples: ['Alice Smith'] }),
        ),
        timeFormat: v.optional(
          v.pipe(
            v.union([v.literal(12), v.literal(24)]),
            v.description('Must be a number 12 or 24'),
            v.metadata({ examples: [12] }),
          ),
        ),
        weekStart: v.optional(
          v.pipe(
            v.picklist([
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ]),
            v.metadata({ examples: ['Monday'] }),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Timezone is used to create user's default schedule from Monday to Friday from 9AM to 5PM. If it is not passed then user does not have\n      a default schedule and it must be created manually via the /schedules endpoint. Until the schedule is created, the user can't access availability atom to set his / her availability nor booked.\n      It will default to Europe/London if not passed.",
            ),
            v.metadata({ examples: ['America/New_York'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        avatarUrl: v.optional(
          v.pipe(
            v.string(),
            v.description("URL of the user's avatar image"),
            v.metadata({
              examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
            }),
          ),
        ),
        bio: v.optional(
          v.pipe(v.string(), v.description('Bio'), v.metadata({ examples: ['I am a bio'] })),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
            ),
            v.metadata({ examples: [{ key: 'value' }] }),
          ),
        ),
      }),
    )
    .output(CreateManagedUserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdUsersUserId: t.procedure
    .input(v.object({ clientId: v.string(), userId: v.number() }))
    .output(GetManagedUserOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdUsersUserId: t.procedure
    .input(v.object({ clientId: v.string(), userId: v.number() }))
    .output(GetManagedUserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientIdUsersUserId: t.procedure
    .input(
      v.object({
        clientId: v.string(),
        userId: v.number(),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
        timeFormat: v.optional(
          v.pipe(
            v.union([v.literal(12), v.literal(24)]),
            v.description('Must be 12 or 24'),
            v.metadata({ examples: [12] }),
          ),
        ),
        defaultScheduleId: v.optional(v.number()),
        weekStart: v.optional(
          v.pipe(
            v.picklist([
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ]),
            v.metadata({ examples: ['Monday'] }),
          ),
        ),
        timeZone: v.optional(v.string()),
        locale: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        avatarUrl: v.optional(
          v.pipe(
            v.string(),
            v.description("URL of the user's avatar image"),
            v.metadata({
              examples: ['https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png'],
            }),
          ),
        ),
        bio: v.optional(
          v.pipe(v.string(), v.description('Bio'), v.metadata({ examples: ['I am a bio'] })),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
            ),
            v.metadata({ examples: [{ key: 'value' }] }),
          ),
        ),
      }),
    )
    .output(GetManagedUserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdUsersUserIdForceRefresh: t.procedure
    .input(v.object({ userId: v.number(), clientId: v.string() }))
    .output(KeysResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientIdRefresh: t.procedure
    .input(
      v.object({
        clientId: v.string(),
        refreshToken: v.pipe(v.string(), v.description("Managed user's refresh token.")),
      }),
    )
    .output(KeysResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdWebhooks: t.procedure
    .input(
      v.object({
        clientId: v.string(),
        take: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(250)), 250),
          v.metadata({ examples: [25] }),
        ),
        skip: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0)), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(OAuthClientWebhooksOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdWebhooks: t.procedure
    .input(
      v.object({
        clientId: v.string(),
        payloadTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            ),
            v.metadata({
              examples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
        ),
        active: v.boolean(),
        subscriberUrl: v.string(),
        triggers: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.metadata({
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
        ),
        secret: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.literal('2021-10-20'),
            v.description('The version of the webhook'),
            v.metadata({ examples: ['2021-10-20'] }),
          ),
        ),
      }),
    )
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdWebhooks: t.procedure
    .input(v.object({ clientId: v.string() }))
    .output(DeleteManyWebhooksOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: v.string(), clientId: v.string() }))
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: v.string(), clientId: v.string() }))
    .output(OAuthClientWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.string(),
        clientId: v.string(),
        payloadTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            ),
            v.metadata({
              examples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
        ),
        active: v.optional(v.boolean()),
        subscriberUrl: v.optional(v.string()),
        triggers: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.metadata({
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
          ),
        ),
        secret: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.literal('2021-10-20'),
            v.description('The version of the webhook'),
            v.metadata({ examples: ['2021-10-20'] }),
          ),
        ),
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
    .input(v.object({ clientId: v.string() }))
    .output(GetOAuthClientResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientId: t.procedure
    .input(v.object({ clientId: v.string() }))
    .output(GetOAuthClientResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientId: t.procedure
    .input(
      v.object({
        clientId: v.string(),
        logo: v.optional(v.string()),
        name: v.optional(v.string()),
        redirectUris: v.optional(v.array(v.string())),
        bookingRedirectUri: v.optional(v.string()),
        bookingCancelRedirectUri: v.optional(v.string()),
        bookingRescheduleRedirectUri: v.optional(v.string()),
        areEmailsEnabled: v.optional(v.boolean()),
        areDefaultEventTypesEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
            ),
          ),
        ),
        areCalendarEventsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
            ),
          ),
        ),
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
      v.partial(
        v.object({
          username: v.string(),
          eventSlug: v.string(),
          usernames: v.string(),
          orgSlug: v.string(),
          orgId: v.number(),
          sortCreatedAt: v.picklist(['asc', 'desc']),
        }),
      ),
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
    .input(v.object({ eventTypeId: v.string() }))
    .output(GetEventTypeOutput20240614Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeId: t.procedure
    .input(v.object({ eventTypeId: v.number() }))
    .output(DeleteEventTypeOutput20240614Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeId: t.procedure
    .input(
      v.object({
        eventTypeId: v.number(),
        lengthInMinutes: v.optional(v.pipe(v.number(), v.metadata({ examples: [60] }))),
        lengthInMinutesOptions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
            ),
            v.metadata({ examples: [[15, 30, 60]] }),
          ),
        ),
        title: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Learn the secrets of masterchief!'] })),
        ),
        slug: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['learn-the-secrets-of-masterchief'] })),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Discover the culinary wonders of the Argentina by making the best flan ever!',
              ],
            }),
          ),
        ),
        bookingFields: v.optional(
          v.pipe(
            v.array(
              v.union([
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
            ),
            v.description(
              'Complete set of booking form fields. This array replaces all existing booking fields. To modify existing fields, first fetch the current event type, then include all desired fields in this array. Sending only one field will remove all other custom fields, keeping only default fields plus the provided one.',
            ),
          ),
        ),
        disableGuests: v.optional(
          v.pipe(
            v.boolean(),
            v.description("If true, person booking this event can't add guests via their emails."),
          ),
        ),
        slotInterval: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
            ),
          ),
        ),
        minimumBookingNotice: v.optional(
          v.pipe(
            v.number(),
            v.description('Minimum number of minutes before the event that a booking can be made.'),
          ),
        ),
        beforeEventBuffer: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
            ),
          ),
        ),
        afterEventBuffer: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
            ),
          ),
        ),
        scheduleId: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "If you want that this event has different schedule than user's default one you can specify it here.",
            ),
          ),
        ),
        bookingLimitsCount: v.optional(
          v.pipe(
            v.union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema]),
            v.description('Limit how many times this event can be booked'),
          ),
        ),
        bookerActiveBookingsLimit: v.optional(
          v.pipe(
            v.union([BookerActiveBookingsLimit20240614Schema, Disabled20240614Schema]),
            v.description(
              'Limit the number of active bookings a booker can make for this event type.',
            ),
          ),
        ),
        onlyShowFirstAvailableSlot: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
            ),
          ),
        ),
        bookingLimitsDuration: v.optional(
          v.pipe(
            v.union([BaseBookingLimitsDuration20240614Schema, Disabled20240614Schema]),
            v.description('Limit total amount of time that this event can be booked'),
          ),
        ),
        bookingWindow: v.optional(
          v.pipe(
            v.union([
              BusinessDaysWindow20240614Schema,
              CalendarDaysWindow20240614Schema,
              RangeWindow20240614Schema,
              Disabled20240614Schema,
            ]),
            v.description('Limit how far in the future this event can be booked'),
          ),
        ),
        offsetStart: v.optional(
          v.pipe(
            v.number(),
            v.description('Offset timeslots shown to bookers by a specified number of minutes'),
          ),
        ),
        bookerLayouts: v.optional(
          v.pipe(
            BookerLayouts20240614Schema,
            v.description(
              'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
            ),
          ),
        ),
        confirmationPolicy: v.optional(
          v.pipe(
            v.union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema]),
            v.description(
              'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.union([Recurrence20240614Schema, Disabled20240614Schema]),
            v.description('Create a recurring event type.'),
          ),
        ),
        requiresBookerEmailVerification: v.optional(v.boolean()),
        hideCalendarNotes: v.optional(v.boolean()),
        lockTimeZoneToggleOnBookingPage: v.optional(v.boolean()),
        color: v.optional(EventTypeColor20240614Schema),
        seats: v.optional(
          v.pipe(
            v.union([Seats20240614Schema, Disabled20240614Schema]),
            v.description('Create an event type with multiple seats.'),
          ),
        ),
        customName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
            ),
            v.metadata({ examples: ['{Event type title} between {Organiser} and {Scheduler}'] }),
          ),
        ),
        destinationCalendar: v.optional(DestinationCalendar20240614Schema),
        useDestinationCalendarEmail: v.optional(v.boolean()),
        hideCalendarEventDetails: v.optional(v.boolean()),
        successRedirectUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A valid URL where the booker will redirect to, once the booking is completed successfully',
            ),
            v.metadata({ examples: ['https://masterchief.com/argentina/flan/video/9129412'] }),
          ),
        ),
        hideOrganizerEmail: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
            ),
          ),
        ),
        calVideoSettings: v.optional(
          v.pipe(CalVideoSettingsSchema, v.description('Cal video settings for the event type')),
        ),
        hidden: v.optional(v.boolean()),
        bookingRequiresAuthentication: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
          ),
        ),
        disableCancelling: v.optional(
          v.pipe(
            DisableCancelling20240614Schema,
            v.description('Settings for disabling cancelling of this event type.'),
            v.metadata({ examples: [{ disabled: true }] }),
          ),
        ),
        disableRescheduling: v.optional(
          v.pipe(
            DisableRescheduling20240614Schema,
            v.description(
              'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
            ),
            v.metadata({ examples: [{ disabled: false, minutesBefore: 60 }] }),
          ),
        ),
        interfaceLanguage: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
            ),
          ),
        ),
        allowReschedulingPastBookings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enabling this option allows for past events to be rescheduled.'),
        ),
        allowReschedulingCancelledBookings: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
          ),
        ),
        showOptimizedSlots: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Arrange time slots to optimize availability.'),
        ),
        locations: v.optional(
          v.pipe(
            v.array(
              v.union([
                InputAddressLocation20240614Schema,
                InputLinkLocation20240614Schema,
                InputIntegrationLocation20240614Schema,
                InputPhoneLocation20240614Schema,
                InputAttendeeAddressLocation20240614Schema,
                InputAttendeePhoneLocation20240614Schema,
                InputAttendeeDefinedLocation20240614Schema,
              ]),
            ),
            v.description(
              'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateEventTypeOutput20240614Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(
      v.object({
        eventTypeId: v.number(),
        take: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(250)), 250),
          v.metadata({ examples: [25] }),
        ),
        skip: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0)), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(EventTypeWebhooksOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(
      v.object({
        eventTypeId: v.number(),
        payloadTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            ),
            v.metadata({
              examples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
        ),
        active: v.boolean(),
        subscriberUrl: v.string(),
        triggers: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.metadata({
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
        ),
        secret: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.literal('2021-10-20'),
            v.description('The version of the webhook'),
            v.metadata({ examples: ['2021-10-20'] }),
          ),
        ),
      }),
    )
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(v.object({ eventTypeId: v.number() }))
    .output(DeleteManyWebhooksOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: v.string(), eventTypeId: v.number() }))
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: v.string(), eventTypeId: v.number() }))
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.string(),
        eventTypeId: v.number(),
        payloadTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            ),
            v.metadata({
              examples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
        ),
        active: v.optional(v.boolean()),
        subscriberUrl: v.optional(v.string()),
        triggers: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.metadata({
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
          ),
        ),
        secret: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.literal('2021-10-20'),
            v.description('The version of the webhook'),
            v.metadata({ examples: ['2021-10-20'] }),
          ),
        ),
      }),
    )
    .output(EventTypeWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdPrivateLinks: t.procedure
    .input(v.object({ eventTypeId: v.number() }))
    .output(GetPrivateLinksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypesEventTypeIdPrivateLinks: t.procedure
    .input(
      v.object({
        eventTypeId: v.number(),
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Expiration date for time-based links'),
            v.metadata({ examples: ['2024-12-31T23:59:59.000Z'] }),
          ),
        ),
        maxUsageCount: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1)), 1),
          v.description(
            'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
          ),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(CreatePrivateLinkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdPrivateLinksLinkId: t.procedure
    .input(v.object({ eventTypeId: v.number(), linkId: v.string() }))
    .output(DeletePrivateLinkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeIdPrivateLinksLinkId: t.procedure
    .input(
      v.object({
        eventTypeId: v.number(),
        linkId: v.string(),
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('New expiration date for time-based links'),
            v.metadata({ examples: ['2024-12-31T23:59:59.000Z'] }),
          ),
        ),
        maxUsageCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(1)),
            v.description('New maximum number of times the link can be used'),
            v.metadata({ examples: [10] }),
          ),
        ),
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
    .input(v.object({ clientId: v.string() }))
    .output(OAuth2ClientResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AuthOauth2Token: t.procedure
    .input(
      v.union([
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
    .input(v.object({ scheduleId: v.number() }))
    .output(GetScheduleOutput20240611Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SchedulesScheduleId: t.procedure
    .input(v.object({ scheduleId: v.number() }))
    .output(DeleteScheduleOutput20240611Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SchedulesScheduleId: t.procedure
    .input(
      v.object({
        scheduleId: v.string(),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['One-on-one coaching'] }))),
        timeZone: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Europe/Rome'] }))),
        availability: v.optional(
          v.pipe(
            v.array(ScheduleAvailabilityInput20240611Schema),
            v.metadata({
              examples: [[{ days: ['Monday', 'Tuesday'], startTime: '09:00', endTime: '10:00' }]],
            }),
          ),
        ),
        isDefault: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        overrides: v.optional(
          v.pipe(
            v.array(ScheduleOverrideInput20240611Schema),
            v.metadata({
              examples: [[{ date: '2024-05-20', startTime: '12:00', endTime: '14:00' }]],
            }),
          ),
        ),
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
      v.object({
        integration: v.string(),
        externalId: v.string(),
        credentialId: v.string(),
        delegationCredentialId: v.optional(v.string()),
      }),
    )
    .output(SelectedCalendarOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Slots: t.procedure
    .input(
      v.object({
        bookingUidToReschedule: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['abc123def456'] })),
        ),
        start: v.pipe(v.string(), v.metadata({ examples: ['2050-09-05'] })),
        end: v.pipe(v.string(), v.metadata({ examples: ['2050-09-06'] })),
        organizationSlug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['org-slug'] }))),
        teamSlug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['team-slug'] }))),
        username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['bob'] }))),
        eventTypeSlug: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['event-type-slug'] })),
        ),
        eventTypeId: v.optional(v.pipe(v.number(), v.metadata({ examples: ['100'] }))),
        usernames: v.optional(v.pipe(v.string(), v.metadata({ examples: ['alice,bob'] }))),
        format: v.optional(v.pipe(v.string(), v.metadata({ examples: ['range'] }))),
        duration: v.optional(v.pipe(v.number(), v.metadata({ examples: ['60'] }))),
        timeZone: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Europe/Rome'] }))),
      }),
    )
    .output(
      v.union([
        v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.metadata({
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
        ),
        v.pipe(
          v.record(
            v.string(),
            v.array(v.partial(v.object({ start: v.string(), end: v.string() }))),
          ),
          v.metadata({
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
        ),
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
    .input(v.object({ uid: v.string() }))
    .output(GetReservedSlotOutput20240904Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SlotsReservationsUid: t.procedure
    .input(v.object({ uid: v.string() }))
    .output(v.pipe(v.object({}), v.metadata({ examples: [{ status: 'success' }] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SlotsReservationsUid: t.procedure
    .input(
      v.object({
        uid: v.string(),
        eventTypeId: v.pipe(
          v.number(),
          v.description('The ID of the event type for which slot should be reserved.'),
          v.metadata({ examples: [1] }),
        ),
        slotStart: v.pipe(
          v.string(),
          v.description('ISO 8601 datestring in UTC timezone representing available slot.'),
          v.metadata({ examples: ['2024-09-04T09:00:00Z'] }),
        ),
        slotDuration: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
            ),
            v.metadata({ examples: ['30'] }),
          ),
        ),
        reservationDuration: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret).\n      \n      For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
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
    .input(v.object({ state: v.string(), code: v.string() }))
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
      v.object({
        take: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(250)), 250),
          v.metadata({ examples: [25] }),
        ),
        skip: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0)), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(UserVerifiedEmailsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesPhones: t.procedure
    .input(
      v.object({
        take: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(250)), 250),
          v.metadata({ examples: [25] }),
        ),
        skip: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0)), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(UserVerifiedPhonesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesEmailsId: t.procedure
    .input(v.object({ id: v.number() }))
    .output(UserVerifiedEmailOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesPhonesId: t.procedure
    .input(v.object({ id: v.number() }))
    .output(UserVerifiedPhoneOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(
      v.object({
        take: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(250)), 250),
          v.metadata({ examples: [25] }),
        ),
        skip: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0)), 0),
          v.metadata({ examples: [0] }),
        ),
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
    .input(v.object({ webhookId: v.string() }))
    .output(UserWebhookOutputResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: v.string() }))
    .output(UserWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.string(),
        payloadTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
            ),
            v.metadata({
              examples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
        ),
        active: v.optional(v.boolean()),
        subscriberUrl: v.optional(v.string()),
        triggers: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.metadata({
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
          ),
        ),
        secret: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.literal('2021-10-20'),
            v.description('The version of the webhook'),
            v.metadata({ examples: ['2021-10-20'] }),
          ),
        ),
      }),
    )
    .output(UserWebhookOutputResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
