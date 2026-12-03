import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(RefreshApiKeyInputSchema))
    .output(Schema.toStandardSchemaV1(RefreshApiKeyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Bookings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed']),
            ).annotate({ jsonSchemaExamples: ['?status=upcoming,past'] }),
          ),
          attendeeEmail: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['example@domain.com'] }),
          ),
          attendeeName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
          ),
          bookingUid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2NtaeaVcKfpmSZ4CthFdfk'] }),
          ),
          eventTypeIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?eventTypeIds=100,200'] }),
          ),
          eventTypeId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?eventTypeId=100'] }),
          ),
          teamsIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?teamIds=50,60'] }),
          ),
          teamId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?teamId=50'] }),
          ),
          afterStart: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?afterStart=2025-03-07T10:00:00.000Z'],
            }),
          ),
          beforeEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['?beforeEnd=2025-03-07T11:00:00.000Z'] }),
          ),
          afterCreatedAt: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?afterCreatedAt=2025-03-07T10:00:00.000Z'],
            }),
          ),
          beforeCreatedAt: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?beforeCreatedAt=2025-03-14T11:00:00.000Z'],
            }),
          ),
          afterUpdatedAt: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?afterUpdatedAt=2025-03-07T10:00:00.000Z'],
            }),
          ),
          beforeUpdatedAt: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['?beforeUpdatedAt=2025-03-14T11:00:00.000Z'],
            }),
          ),
          sortStart: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              jsonSchemaExamples: ['?sortStart=asc OR ?sortStart=desc'],
            }),
          ),
          sortEnd: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              jsonSchemaExamples: ['?sortEnd=asc OR ?sortEnd=desc'],
            }),
          ),
          sortCreated: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              jsonSchemaExamples: ['?sortCreated=asc OR ?sortCreated=desc'],
            }),
          ),
          sortUpdatedAt: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({
              jsonSchemaExamples: ['?sortUpdated=asc OR ?sortUpdated=desc'],
            }),
          ),
          take: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))).annotate({
            jsonSchemaExamples: [10],
          }),
          skip: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [0],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBookingsOutput20240813Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Bookings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateBookingOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBySeatSeatUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ seatUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBookingOutput20240813Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBookingOutput20240813Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidRecordings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBookingRecordingsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidTranscripts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBookingTranscriptsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReschedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          body: Schema.Union([
            RescheduleBookingInput20240813Schema,
            RescheduleSeatedBookingInput20240813Schema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RescheduleBookingOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          body: Schema.Union([
            CancelBookingInput20240813Schema,
            CancelSeatedBookingInput20240813Schema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelBookingOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidMarkAbsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          host: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the host was absent',
              jsonSchemaExamples: [false],
            }),
          ),
          attendees: Schema.optionalKey(Schema.Array(MarkAbsentAttendeeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarkAbsentBookingOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReassign: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReassignBookingOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidReassignUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          userId: Schema.Number,
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reason for reassigning the booking',
              jsonSchemaExamples: ['Host has to take another call'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReassignBookingOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidConfirm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBookingOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reason for declining a booking that requires a confirmation',
              jsonSchemaExamples: ['Host has to take another call'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBookingOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidCalendarLinks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(CalendarLinksOutput20240813Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidReferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          type: Schema.optionalKey(
            Schema.Literals([
              'google_calendar',
              'office365_calendar',
              'daily_video',
              'google_video',
              'office365_video',
              'zoom_video',
            ]).annotate({ jsonSchemaExamples: ['google_calendar'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookingReferencesOutput20240813Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidConferencingSessions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBookingVideoSessionsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2BookingsBookingUidLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          location: Schema.optionalKey(
            Schema.Union([
              UpdateInputAddressLocation20240813Schema,
              UpdateBookingInputAttendeeAddressLocation20240813Schema,
              UpdateBookingInputAttendeeDefinedLocation20240813Schema,
              UpdateBookingInputAttendeePhoneLocation20240813Schema,
              UpdateBookingInputLinkLocation20240813Schema,
              UpdateBookingInputPhoneLocation20240813Schema,
              UpdateBookingInputIntegrationLocation20240813Schema,
            ]).annotate({
              description:
                'One of the event type locations. If instead of passing one of the location objects as required by schema you are still passing a string please use an object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBookingLocationOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidAttendees: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBookingAttendeesOutput20240813Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidAttendees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the attendee.',
            jsonSchemaExamples: ['John Doe'],
          }),
          timeZone: Schema.String.annotate({
            description: 'The time zone of the attendee.',
            jsonSchemaExamples: ['America/New_York'],
          }),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The phone number of the attendee in international format.',
              jsonSchemaExamples: ['+919876543210'],
            }),
          ),
          language: Schema.Literals([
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
            .pipe(Schema.withDecodingDefault(Effect.succeed('en')))
            .annotate({
              description: 'The preferred language of the attendee. Used for booking confirmation.',
              jsonSchemaExamples: ['it'],
            }),
          email: Schema.String.annotate({
            description: 'The email of the attendee.',
            jsonSchemaExamples: ['john.doe@example.com'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddAttendeeOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingUidAttendeesAttendeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookingUid: Schema.String, attendeeId: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBookingAttendeeOutput20240813Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BookingsBookingUidAttendeesAttendeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookingUid: Schema.String, attendeeId: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveAttendeeOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingUidGuests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUid: Schema.String,
          guests: Schema.Array(GuestSchema).annotate({
            description: 'Array of guests to add to the booking. Maximum 10 guests per request.',
            jsonSchemaExamples: [
              [
                { email: 'john.doe@example.com', name: 'John Doe', timeZone: 'America/New_York' },
                { email: 'jane.smith@example.com', name: 'Jane Smith' },
              ],
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddGuestsOutput20240813Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnections: t.procedure
    .output(Schema.toStandardSchemaV1(ListConnectionsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnectionsConnectionIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-01'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-31'] }),
          timeZone: Schema.optionalKey(Schema.String),
          calendarId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('primary'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUnifiedCalendarEventsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsConnectionsConnectionIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          calendarId: Schema.optionalKey(Schema.String),
          title: Schema.String.annotate({ description: 'Title of the calendar event' }),
          start: CreateEventDateTimeWithZoneSchema.annotate({
            description: 'Start date and time with time zone',
          }),
          end: CreateEventDateTimeWithZoneSchema.annotate({
            description: 'End date and time with time zone',
          }),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Description of the event' }),
          ),
          attendees: Schema.optionalKey(
            Schema.Array(CreateEventAttendeeSchema).annotate({ description: 'List of attendees' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          eventId: Schema.String,
          calendarId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          eventId: Schema.String,
          calendarId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsConnectionsConnectionIdEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          eventId: Schema.String,
          calendarId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              timeZone: Schema.optionalKey(Schema.String),
            }).annotate({
              description: 'Start date and time of the calendar event with timezone information',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              timeZone: Schema.optionalKey(Schema.String),
            }).annotate({
              description: 'End date and time of the calendar event with timezone information',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the calendar event' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Detailed description of the calendar event',
            }),
          ),
          attendees: Schema.optionalKey(
            Schema.NullOr(Schema.Array(UpdateCalendarEventAttendeeSchema)).annotate({
              description:
                'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(CalendarEventStatusSchema).annotate({ jsonSchemaExamples: ['accepted'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsConnectionsConnectionIdFreebusy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBusyTimesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEventsEventUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CalendarsCalendarEventsEventUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literals(['google', 'office365', 'apple']),
          eventUid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsCalendarEventsEventUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literal('google'),
          eventUid: Schema.String,
          start: Schema.optionalKey(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              timeZone: Schema.optionalKey(Schema.String),
            }).annotate({
              description: 'Start date and time of the calendar event with timezone information',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              timeZone: Schema.optionalKey(Schema.String),
            }).annotate({
              description: 'End date and time of the calendar event with timezone information',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the calendar event' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Detailed description of the calendar event',
            }),
          ),
          attendees: Schema.optionalKey(
            Schema.NullOr(Schema.Array(UpdateCalendarEventAttendeeSchema)).annotate({
              description:
                'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(CalendarEventStatusSchema).annotate({ jsonSchemaExamples: ['accepted'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEventEventUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literal('google'), eventUid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CalendarsCalendarEventEventUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literal('google'),
          eventUid: Schema.String,
          start: Schema.optionalKey(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              timeZone: Schema.optionalKey(Schema.String),
            }).annotate({
              description: 'Start date and time of the calendar event with timezone information',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              timeZone: Schema.optionalKey(Schema.String),
            }).annotate({
              description: 'End date and time of the calendar event with timezone information',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the calendar event' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Detailed description of the calendar event',
            }),
          ),
          attendees: Schema.optionalKey(
            Schema.NullOr(Schema.Array(UpdateCalendarEventAttendeeSchema)).annotate({
              description:
                'List of attendees. CAUTION: You must pass the entire array with all updated values. Any attendees not included in this array will be removed from the event.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(CalendarEventStatusSchema).annotate({ jsonSchemaExamples: ['accepted'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literals(['google', 'office365', 'apple']),
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-01'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-31'] }),
          timeZone: Schema.optionalKey(Schema.String),
          calendarId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('primary'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUnifiedCalendarEventsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literals(['google', 'office365', 'apple']),
          title: Schema.String.annotate({ description: 'Title of the calendar event' }),
          start: CreateEventDateTimeWithZoneSchema.annotate({
            description: 'Start date and time with time zone',
          }),
          end: CreateEventDateTimeWithZoneSchema.annotate({
            description: 'End date and time with time zone',
          }),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Description of the event' }),
          ),
          attendees: Schema.optionalKey(
            Schema.Array(CreateEventAttendeeSchema).annotate({ description: 'List of attendees' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUnifiedCalendarEventOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarFreebusy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literals(['google', 'office365', 'apple']),
          from: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['2026-03-10'] }),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBusyTimesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsIcsFeedSave: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIcsFeedInputDtoSchema))
    .output(Schema.toStandardSchemaV1(CreateIcsFeedOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsIcsFeedCheck: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsBusyTimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loggedInUsersTz: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['America/New_York'] }),
          ),
          dateFrom: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-10-01'] }),
          ),
          dateTo: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-10-31'] }),
          ),
          credentialId: Schema.Number,
          externalId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBusyTimesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Calendars: t.procedure
    .output(Schema.toStandardSchemaV1(ConnectedCalendarsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literals(['office365', 'google']),
          isDryRun: Schema.Boolean,
          redir: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarSave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.String,
          code: Schema.String,
          calendar: Schema.Literals(['office365', 'google']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literal('apple'),
          username: Schema.String,
          password: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CalendarsCalendarCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar: Schema.Literals(['apple', 'google', 'office365']) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CalendarsCalendarDisconnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar: Schema.Literals(['apple', 'google', 'office365']),
          id: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Credential ID of the calendar to delete, as returned by the /calendars endpoint',
            jsonSchemaExamples: [10],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedCalendarCredentialsOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ConferencingAppConnect: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.Literal('google-meet') })))
    .output(Schema.toStandardSchemaV1(ConferencingAppOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingAppOauthAuthUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.Literals(['zoom', 'msteams']),
          returnTo: Schema.String,
          onErrorReturnTo: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConferencingAppsOauthUrlResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingAppOauthCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.String,
          app: Schema.Literals(['zoom', 'msteams']),
          code: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Conferencing: t.procedure
    .output(Schema.toStandardSchemaV1(ConferencingAppsOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ConferencingAppDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.Literals(['google-meet', 'zoom', 'msteams', 'daily-video']) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetDefaultConferencingAppOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConferencingDefault: t.procedure
    .output(Schema.toStandardSchemaV1(GetDefaultConferencingAppOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ConferencingAppDisconnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.Literals(['google-meet', 'zoom', 'msteams']) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisconnectConferencingAppOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          offset: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          emails: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: ['?emails=email1@example.com,email2@example.com'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetManagedUsersOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          email: Schema.String.annotate({ jsonSchemaExamples: ['alice@example.com'] }),
          name: Schema.String.annotate({
            description: "Managed user's name is used in emails",
            jsonSchemaExamples: ['Alice Smith'],
          }),
          timeFormat: Schema.optionalKey(
            Schema.Literals([12, 24]).annotate({
              description: 'Must be a number 12 or 24',
              jsonSchemaExamples: [12],
            }),
          ),
          weekStart: Schema.optionalKey(
            Schema.Literals([
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ]).annotate({ jsonSchemaExamples: ['Monday'] }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Timezone is used to create user's default schedule from Monday to Friday from 9AM to 5PM. If it is not passed then user does not have\n      a default schedule and it must be created manually via the /schedules endpoint. Until the schedule is created, the user can't access availability atom to set his / her availability nor booked.\n      It will default to Europe/London if not passed.",
              jsonSchemaExamples: ['America/New_York'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ jsonSchemaExamples: ['en'] }),
          ),
          avatarUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL of the user's avatar image",
              jsonSchemaExamples: [
                'https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png',
              ],
            }),
          ),
          bio: Schema.optionalKey(
            Schema.String.annotate({ description: 'Bio', jsonSchemaExamples: ['I am a bio'] }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateManagedUserOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String, userId: Schema.Number })),
    )
    .output(Schema.toStandardSchemaV1(GetManagedUserOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String, userId: Schema.Number })),
    )
    .output(Schema.toStandardSchemaV1(GetManagedUserOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          userId: Schema.Number,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          timeFormat: Schema.optionalKey(
            Schema.Literals([12, 24]).annotate({
              description: 'Must be 12 or 24',
              jsonSchemaExamples: [12],
            }),
          ),
          defaultScheduleId: Schema.optionalKey(Schema.Number),
          weekStart: Schema.optionalKey(
            Schema.Literals([
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ]).annotate({ jsonSchemaExamples: ['Monday'] }),
          ),
          timeZone: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ jsonSchemaExamples: ['en'] }),
          ),
          avatarUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL of the user's avatar image",
              jsonSchemaExamples: [
                'https://cal.com/api/avatar/2b735186-b01b-46d3-87da-019b8f61776b.png',
              ],
            }),
          ),
          bio: Schema.optionalKey(
            Schema.String.annotate({ description: 'Bio', jsonSchemaExamples: ['I am a bio'] }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'You can store any additional data you want here. Metadata must have at most 50 keys, each key up to 40 characters, and values up to 500 characters.',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetManagedUserOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdUsersUserIdForceRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.Number, clientId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(KeysResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientIdRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          refreshToken: Schema.String.annotate({ description: "Managed user's refresh token." }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeysResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          take: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthClientWebhooksOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClientsClientIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          payloadTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
              jsonSchemaExamples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
          active: Schema.Boolean,
          subscriberUrl: Schema.String,
          triggers: Schema.Array(
            Schema.Literals([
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
          ).annotate({
            jsonSchemaExamples: [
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
          secret: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(
            Schema.Literal('2021-10-20').annotate({
              description: 'The version of the webhook',
              jsonSchemaExamples: ['2021-10-20'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteManyWebhooksOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String,
          clientId: Schema.String,
          payloadTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
              jsonSchemaExamples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
          active: Schema.optionalKey(Schema.Boolean),
          subscriberUrl: Schema.optionalKey(Schema.String),
          triggers: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({
              jsonSchemaExamples: [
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
          secret: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(
            Schema.Literal('2021-10-20').annotate({
              description: 'The version of the webhook',
              jsonSchemaExamples: ['2021-10-20'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthClientWebhookOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClients: t.procedure
    .output(Schema.toStandardSchemaV1(GetOAuthClientsResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthClients: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOAuthClientInputSchema))
    .output(Schema.toStandardSchemaV1(CreateOAuthClientResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthClientsClientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetOAuthClientResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OauthClientsClientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetOAuthClientResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OauthClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String,
          logo: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
          bookingRedirectUri: Schema.optionalKey(Schema.String),
          bookingCancelRedirectUri: Schema.optionalKey(Schema.String),
          bookingRescheduleRedirectUri: Schema.optionalKey(Schema.String),
          areEmailsEnabled: Schema.optionalKey(Schema.Boolean),
          areDefaultEventTypesEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, when creating a managed user the managed user will have 4 default event types: 30 and 60 minutes without Cal video, 30 and 60 minutes with Cal video. Set this as false if you want to create a managed user and then manually create event types for the user.',
            }),
          ),
          areCalendarEventsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true and if managed user has calendar connected, calendar events will be created. Disable it if you manually create calendar events. Default to true.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOAuthClientResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2DestinationCalendars: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationCalendarsInputBodyDtoSchema))
    .output(Schema.toStandardSchemaV1(DestinationCalendarsOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          eventSlug: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.String),
          orgSlug: Schema.optionalKey(Schema.String),
          orgId: Schema.optionalKey(Schema.Number),
          sortCreatedAt: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEventTypesOutput20240614Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEventTypeInput20240614Schema))
    .output(Schema.toStandardSchemaV1(CreateEventTypeOutput20240614Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventTypeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetEventTypeOutput20240614Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventTypeId: Schema.Number })))
    .output(Schema.toStandardSchemaV1(DeleteEventTypeOutput20240614Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.Number,
          lengthInMinutes: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [60] })),
          lengthInMinutesOptions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'If you want that user can choose between different lengths of the event you can specify them here. Must include the provided `lengthInMinutes`.',
              jsonSchemaExamples: [[15, 30, 60]],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Learn the secrets of masterchief!'] }),
          ),
          slug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['learn-the-secrets-of-masterchief'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'Discover the culinary wonders of the Argentina by making the best flan ever!',
              ],
            }),
          ),
          bookingFields: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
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
            ).annotate({
              description:
                'Complete set of booking form fields. This array replaces all existing booking fields. To modify existing fields, first fetch the current event type, then include all desired fields in this array. Sending only one field will remove all other custom fields, keeping only default fields plus the provided one.',
            }),
          ),
          disableGuests: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "If true, person booking this event can't add guests via their emails.",
            }),
          ),
          slotInterval: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Number representing length of each slot when event is booked. By default it equal length of the event type.\n      If event length is 60 minutes then we would have slots 9AM, 10AM, 11AM etc. but if it was changed to 30 minutes then\n      we would have slots 9AM, 9:30AM, 10AM, 10:30AM etc. as the available times to book the 60 minute event.',
            }),
          ),
          minimumBookingNotice: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Minimum number of minutes before the event that a booking can be made.',
            }),
          ),
          beforeEventBuffer: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Extra time automatically blocked on your calendar before a meeting starts. This gives you time to prepare, review notes, or transition from your previous activity.',
            }),
          ),
          afterEventBuffer: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Extra time automatically blocked on your calendar after a meeting ends. This gives you time to wrap up, add notes, or decompress before your next commitment.',
            }),
          ),
          scheduleId: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "If you want that this event has different schedule than user's default one you can specify it here.",
            }),
          ),
          bookingLimitsCount: Schema.optionalKey(
            Schema.Union([BaseBookingLimitsCount20240614Schema, Disabled20240614Schema]).annotate({
              description: 'Limit how many times this event can be booked',
            }),
          ),
          bookerActiveBookingsLimit: Schema.optionalKey(
            Schema.Union([
              BookerActiveBookingsLimit20240614Schema,
              Disabled20240614Schema,
            ]).annotate({
              description:
                'Limit the number of active bookings a booker can make for this event type.',
            }),
          ),
          onlyShowFirstAvailableSlot: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This will limit your availability for this event type to one slot per day, scheduled at the earliest available time.',
            }),
          ),
          bookingLimitsDuration: Schema.optionalKey(
            Schema.Union([
              BaseBookingLimitsDuration20240614Schema,
              Disabled20240614Schema,
            ]).annotate({
              description: 'Limit total amount of time that this event can be booked',
            }),
          ),
          bookingWindow: Schema.optionalKey(
            Schema.Union([
              BusinessDaysWindow20240614Schema,
              CalendarDaysWindow20240614Schema,
              RangeWindow20240614Schema,
              Disabled20240614Schema,
            ]).annotate({ description: 'Limit how far in the future this event can be booked' }),
          ),
          offsetStart: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Offset timeslots shown to bookers by a specified number of minutes',
            }),
          ),
          bookerLayouts: Schema.optionalKey(
            BookerLayouts20240614Schema.annotate({
              description:
                'Should booker have week, month or column view. Specify default layout and enabled layouts user can pick.',
            }),
          ),
          confirmationPolicy: Schema.optionalKey(
            Schema.Union([BaseConfirmationPolicy20240614Schema, Disabled20240614Schema]).annotate({
              description:
                'Specify how the booking needs to be manually confirmed before it is pushed to the integrations and a confirmation mail is sent.',
            }),
          ),
          recurrence: Schema.optionalKey(
            Schema.Union([Recurrence20240614Schema, Disabled20240614Schema]).annotate({
              description: 'Create a recurring event type.',
            }),
          ),
          requiresBookerEmailVerification: Schema.optionalKey(Schema.Boolean),
          hideCalendarNotes: Schema.optionalKey(Schema.Boolean),
          lockTimeZoneToggleOnBookingPage: Schema.optionalKey(Schema.Boolean),
          color: Schema.optionalKey(EventTypeColor20240614Schema),
          seats: Schema.optionalKey(
            Schema.Union([Seats20240614Schema, Disabled20240614Schema]).annotate({
              description: 'Create an event type with multiple seats.',
            }),
          ),
          customName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Customizable event name with valid variables:\n      {Event type title}, {Organiser}, {Scheduler}, {Location}, {Organiser first name},\n      {Scheduler first name}, {Scheduler last name}, {Event duration}, {LOCATION},\n      {HOST/ATTENDEE}, {HOST}, {ATTENDEE}, {USER}',
              jsonSchemaExamples: ['{Event type title} between {Organiser} and {Scheduler}'],
            }),
          ),
          destinationCalendar: Schema.optionalKey(DestinationCalendar20240614Schema),
          useDestinationCalendarEmail: Schema.optionalKey(Schema.Boolean),
          hideCalendarEventDetails: Schema.optionalKey(Schema.Boolean),
          successRedirectUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A valid URL where the booker will redirect to, once the booking is completed successfully',
              jsonSchemaExamples: ['https://masterchief.com/argentina/flan/video/9129412'],
            }),
          ),
          hideOrganizerEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Boolean to Hide organizer's email address from the booking screen, email notifications, and calendar events",
            }),
          ),
          calVideoSettings: Schema.optionalKey(
            CalVideoSettingsSchema.annotate({
              description: 'Cal video settings for the event type',
            }),
          ),
          hidden: Schema.optionalKey(Schema.Boolean),
          bookingRequiresAuthentication: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Boolean to require authentication for booking this event type via api. If true, only authenticated users who are the event-type owner or org/team admin/owner can book this event type.',
          }),
          disableCancelling: Schema.optionalKey(
            DisableCancelling20240614Schema.annotate({
              description: 'Settings for disabling cancelling of this event type.',
              jsonSchemaExamples: [{ disabled: true }],
            }),
          ),
          disableRescheduling: Schema.optionalKey(
            DisableRescheduling20240614Schema.annotate({
              description:
                'Settings for disabling rescheduling of this event type. Can be always disabled or disabled when less than X minutes before the meeting.',
              jsonSchemaExamples: [{ disabled: false, minutesBefore: 60 }],
            }),
          ),
          interfaceLanguage: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "Set preferred language for the booking interface. Use empty string for visitor's browser language (default).",
            }),
          ),
          allowReschedulingPastBookings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Enabling this option allows for past events to be rescheduled.',
          }),
          allowReschedulingCancelledBookings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When enabled, users will be able to create a new booking when trying to reschedule a cancelled booking.',
          }),
          showOptimizedSlots: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Arrange time slots to optimize availability.' }),
          locations: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                InputAddressLocation20240614Schema,
                InputLinkLocation20240614Schema,
                InputIntegrationLocation20240614Schema,
                InputPhoneLocation20240614Schema,
                InputAttendeeAddressLocation20240614Schema,
                InputAttendeePhoneLocation20240614Schema,
                InputAttendeeDefinedLocation20240614Schema,
              ]),
            ).annotate({
              description:
                'Locations where the event will take place. If not provided, cal video link will be used as the location. Note: Setting a location to a conferencing app does not install the app - the app must already be installed. Via API, only Google Meet (google-meet), Microsoft Teams (office365-video), and Zoom (zoom) can be installed. Cal Video (cal-video) is installed by default. All other conferencing apps must be connected via the Cal.diy web app and are not available for Platform plan customers. You can only set an event type location to an app that has already been installed or connected.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateEventTypeOutput20240614Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.Number,
          take: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTypeWebhooksOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.Number,
          payloadTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
              jsonSchemaExamples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
          active: Schema.Boolean,
          subscriberUrl: Schema.String,
          triggers: Schema.Array(
            Schema.Literals([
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
          ).annotate({
            jsonSchemaExamples: [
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
          secret: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(
            Schema.Literal('2021-10-20').annotate({
              description: 'The version of the webhook',
              jsonSchemaExamples: ['2021-10-20'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventTypeId: Schema.Number })))
    .output(Schema.toStandardSchemaV1(DeleteManyWebhooksOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, eventTypeId: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, eventTypeId: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String,
          eventTypeId: Schema.Number,
          payloadTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
              jsonSchemaExamples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
          active: Schema.optionalKey(Schema.Boolean),
          subscriberUrl: Schema.optionalKey(Schema.String),
          triggers: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({
              jsonSchemaExamples: [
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
          secret: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(
            Schema.Literal('2021-10-20').annotate({
              description: 'The version of the webhook',
              jsonSchemaExamples: ['2021-10-20'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTypeWebhookOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventTypesEventTypeIdPrivateLinks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventTypeId: Schema.Number })))
    .output(Schema.toStandardSchemaV1(GetPrivateLinksOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EventTypesEventTypeIdPrivateLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.Number,
          expiresAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Expiration date for time-based links',
              jsonSchemaExamples: ['2024-12-31T23:59:59.000Z'],
            }),
          ),
          maxUsageCount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Maximum number of times the link can be used. If omitted and expiresAt is not provided, defaults to 1 (one time use).',
              jsonSchemaExamples: [10],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePrivateLinkOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2EventTypesEventTypeIdPrivateLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventTypeId: Schema.Number, linkId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePrivateLinkOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2EventTypesEventTypeIdPrivateLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypeId: Schema.Number,
          linkId: Schema.String,
          expiresAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'New expiration date for time-based links',
              jsonSchemaExamples: ['2024-12-31T23:59:59.000Z'],
            }),
          ),
          maxUsageCount: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'New maximum number of times the link can be used',
              jsonSchemaExamples: [10],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePrivateLinkOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Me: t.procedure.output(Schema.toStandardSchemaV1(GetMeOutputSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2Me: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateManagedUserInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateMeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AuthOauth2ClientsClientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuth2ClientResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AuthOauth2Token: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          OAuth2ExchangeConfidentialInputSchema,
          OAuth2ExchangePublicInputSchema,
          OAuth2RefreshConfidentialInputSchema,
          OAuth2RefreshPublicInputSchema,
        ]),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuth2TokensDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Schedules: t.procedure
    .output(Schema.toStandardSchemaV1(GetSchedulesOutput20240611Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Schedules: t.procedure
    .input(Schema.toStandardSchemaV1(CreateScheduleInput20240611Schema))
    .output(Schema.toStandardSchemaV1(CreateScheduleOutput20240611Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SchedulesDefault: t.procedure
    .output(Schema.toStandardSchemaV1(GetDefaultScheduleOutput20240611Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SchedulesScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.Number })))
    .output(Schema.toStandardSchemaV1(GetScheduleOutput20240611Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SchedulesScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.Number })))
    .output(Schema.toStandardSchemaV1(DeleteScheduleOutput20240611Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SchedulesScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduleId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['One-on-one coaching'] }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Europe/Rome'] }),
          ),
          availability: Schema.optionalKey(
            Schema.Array(ScheduleAvailabilityInput20240611Schema).annotate({
              jsonSchemaExamples: [
                [{ days: ['Monday', 'Tuesday'], startTime: '09:00', endTime: '10:00' }],
              ],
            }),
          ),
          isDefault: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          overrides: Schema.optionalKey(
            Schema.Array(ScheduleOverrideInput20240611Schema).annotate({
              jsonSchemaExamples: [[{ date: '2024-05-20', startTime: '12:00', endTime: '14:00' }]],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateScheduleOutput20240611Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SelectedCalendars: t.procedure
    .input(Schema.toStandardSchemaV1(SelectedCalendarsInputDtoSchema))
    .output(Schema.toStandardSchemaV1(SelectedCalendarOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SelectedCalendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integration: Schema.String,
          externalId: Schema.String,
          credentialId: Schema.String,
          delegationCredentialId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SelectedCalendarOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Slots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingUidToReschedule: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['abc123def456'] }),
          ),
          start: Schema.String.annotate({ jsonSchemaExamples: ['2050-09-05'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2050-09-06'] }),
          organizationSlug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['org-slug'] }),
          ),
          teamSlug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['team-slug'] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bob'] })),
          eventTypeSlug: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['event-type-slug'] }),
          ),
          eventTypeId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['100'] })),
          usernames: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['alice,bob'] }),
          ),
          format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['range'] })),
          duration: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['60'] })),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Europe/Rome'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
            jsonSchemaExamples: [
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
          Schema.Record(
            Schema.String,
            Schema.Array(
              Schema.Struct({
                start: Schema.optionalKey(Schema.String),
                end: Schema.optionalKey(Schema.String),
              }),
            ),
          ).annotate({
            jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SlotsReservations: t.procedure
    .input(Schema.toStandardSchemaV1(ReserveSlotInput20240904Schema))
    .output(Schema.toStandardSchemaV1(ReserveSlotOutputResponse20240904Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SlotsReservationsUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetReservedSlotOutput20240904Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SlotsReservationsUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ jsonSchemaExamples: [{ status: 'success' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SlotsReservationsUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uid: Schema.String,
          eventTypeId: Schema.Number.annotate({
            description: 'The ID of the event type for which slot should be reserved.',
            jsonSchemaExamples: [1],
          }),
          slotStart: Schema.String.annotate({
            description: 'ISO 8601 datestring in UTC timezone representing available slot.',
            jsonSchemaExamples: ['2024-09-04T09:00:00Z'],
          }),
          slotDuration: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "By default slot duration is equal to event type length, but if you want to reserve a slot for an event type that has a variable length you can specify it here as a number in minutes. If you don't have this set explicitly that event type can have one of many lengths you can omit this.",
              jsonSchemaExamples: ['30'],
            }),
          ),
          reservationDuration: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'ONLY for authenticated requests with api key, access token or OAuth credentials (ID + secret).\n      \n      For how many minutes the slot should be reserved - for this long time noone else can book this event type at `start` time. If not provided, defaults to 5 minutes.',
              jsonSchemaExamples: [5],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReserveSlotOutputResponse20240904Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StripeConnect: t.procedure
    .output(Schema.toStandardSchemaV1(StripConnectOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StripeSave: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })))
    .output(Schema.toStandardSchemaV1(StripCredentialsSaveOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StripeCheck: t.procedure
    .output(Schema.toStandardSchemaV1(StripCredentialsCheckOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesEmailsVerificationCodeRequest: t.procedure
    .input(Schema.toStandardSchemaV1(RequestEmailVerificationInputSchema))
    .output(Schema.toStandardSchemaV1(RequestEmailVerificationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesPhonesVerificationCodeRequest: t.procedure
    .input(Schema.toStandardSchemaV1(RequestPhoneVerificationInputSchema))
    .output(Schema.toStandardSchemaV1(RequestPhoneVerificationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesEmailsVerificationCodeVerify: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyEmailInputSchema))
    .output(Schema.toStandardSchemaV1(UserVerifiedEmailOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VerifiedResourcesPhonesVerificationCodeVerify: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyPhoneInputSchema))
    .output(Schema.toStandardSchemaV1(UserVerifiedPhoneOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserVerifiedEmailsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesPhones: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserVerifiedPhonesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesEmailsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number })))
    .output(Schema.toStandardSchemaV1(UserVerifiedEmailOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VerifiedResourcesPhonesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number })))
    .output(Schema.toStandardSchemaV1(UserVerifiedPhoneOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [25] }),
          skip: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWebhooksOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhookInputDtoSchema))
    .output(Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String,
          payloadTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The template of the payload that will be sent to the subscriberUrl, check cal.com/docs/core-features/webhooks for more information',
              jsonSchemaExamples: [
                '{"content":"A new event has been scheduled","type":"{{type}}","name":"{{title}}","organizer":"{{organizer.name}}","booker":"{{attendees.0.name}}"}',
              ],
            }),
          ),
          active: Schema.optionalKey(Schema.Boolean),
          subscriberUrl: Schema.optionalKey(Schema.String),
          triggers: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({
              jsonSchemaExamples: [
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
          secret: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(
            Schema.Literal('2021-10-20').annotate({
              description: 'The version of the webhook',
              jsonSchemaExamples: ['2021-10-20'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWebhookOutputResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
