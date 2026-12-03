import { os } from '@orpc/server'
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
  CancelBookingOutput20240813Schema,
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
  RescheduleBookingOutput20240813Schema,
  RescheduleReasonDefaultFieldInput20240614Schema,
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

export const postV2ApiKeysRefresh = os
  .route({
    method: 'POST',
    path: '/v2/api-keys/refresh',
    tags: ['Api Keys'],
    summary: 'Refresh API Key',
    description:
      'Generate a new API key and delete the current one. Provide API key to refresh as a Bearer token in the Authorization header (e.g. "Authorization: Bearer <apiKey>").',
  })
  .input(RefreshApiKeyInputSchema)
  .output(RefreshApiKeyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Bookings = os
  .route({
    method: 'GET',
    path: '/v2/bookings',
    tags: ['Bookings'],
    summary: 'Get all bookings',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
  .input(
    z.object({
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['upcoming', 'recurring', 'past', 'cancelled', 'unconfirmed'])),
        )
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .meta({ examples: [10] })
        .exactOptional(),
      skip: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(GetBookingsOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Bookings = os
  .route({
    method: 'POST',
    path: '/v2/bookings',
    tags: ['Bookings'],
    summary: 'Create a booking',
    description:
      "\n      POST /v2/bookings is used to create regular bookings, recurring bookings and instant bookings. The request bodies for all 3 are almost the same except:\n      If eventTypeId in the request body is id of a regular event, then regular booking is created.\n\n      If it is an id of a recurring event type, then recurring booking is created.\n\n      Meaning that the request bodies are equal but the outcome depends on what kind of event type it is with the goal of making it as seamless for developers as possible.\n\n      The start needs to be in UTC aka if the timezone is GMT+2 in Rome and meeting should start at 11, then UTC time should have hours 09:00 aka without time zone.\n\n      Finally, there are 2 ways to book an event type belonging to an individual user:\n      1. Provide `eventTypeId` in the request body.\n      2. Provide `eventTypeSlug` and `username` and optionally `organizationSlug` if the user with the username is within an organization.\n\n      And 2 ways to book and event type belonging to a team:\n      1. Provide `eventTypeId` in the request body.\n      2. Provide `eventTypeSlug` and `teamSlug` and optionally `organizationSlug` if the team with the teamSlug is within an organization.\n\n      If you are creating a seated booking for an event type with 'show attendees' disabled, then to retrieve attendees in the response either set 'show attendees' to true on event type level or\n      you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n      For event types that have SMS reminders enabled, you need to pass the attendee's phone number in the request body via `attendee.phoneNumber` (e.g., \"+19876543210\" in international format). This is an optional field, but becomes required when SMS reminders are enabled for the event type. For the complete attendee object structure, see the attendee schema in the `/docs` Swagger endpoint.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
    successStatus: 201,
  })
  .input(z.xor([CreateBookingInput20240813Schema, CreateRecurringBookingInput20240813Schema]))
  .output(CreateBookingOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BookingsBySeatSeatUid = os
  .route({
    method: 'GET',
    path: '/v2/bookings/by-seat/{seatUid}',
    tags: ['Bookings'],
    summary: 'Get a booking by seat UID',
    description:
      "Get a seated booking by its seat reference UID. This is useful when you have a seatUid from a seated booking and want to retrieve the full booking details.\n\n      If you are fetching a seated booking for an event type with 'show attendees' disabled, then to retrieve attendees in the response either set 'show attendees' to true on event type level or\n      you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
  })
  .input(z.object({ seatUid: z.string() }))
  .output(GetBookingOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BookingsBookingUid = os
  .route({
    method: 'GET',
    path: '/v2/bookings/{bookingUid}',
    tags: ['Bookings'],
    summary: 'Get a booking',
    description:
      "`:bookingUid` can be\n\n      1. uid of a normal booking\n\n      2. uid of one of the recurring booking recurrences\n\n      3. uid of recurring booking which will return an array of all recurring booking recurrences (stored as recurringBookingUid on one of the individual recurrences).\n\n      If you are fetching a seated booking for an event type with 'show attendees' disabled, then to retrieve attendees in the response either set 'show attendees' to true on event type level or\n      you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(GetBookingOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BookingsBookingUidRecordings = os
  .route({
    method: 'GET',
    path: '/v2/bookings/{bookingUid}/recordings',
    tags: ['Bookings'],
    summary: 'Get all the recordings for the booking',
    description:
      'Fetches all the recordings for the booking `:bookingUid`. Requires authentication and proper authorization. Access is granted if you are the booking organizer, team admin or org admin/owner.\n\n    <Note>cal-api-version: `2024-08-13` is required in the request header.</Note>\n    ',
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(GetBookingRecordingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BookingsBookingUidTranscripts = os
  .route({
    method: 'GET',
    path: '/v2/bookings/{bookingUid}/transcripts',
    tags: ['Bookings'],
    summary: 'Get Cal Video real time transcript download links for the booking',
    description:
      'Fetches all the transcript download links for the booking `:bookingUid`\n\n    <Note>\n    Transcripts are generated when clicking "Transcribe" during a Cal Video meeting. Download links are valid for 1 hour only - make a new request to generate fresh links after expiration.\n\n    Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.\n    </Note>\n    ',
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(GetBookingTranscriptsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BookingsBookingUidReschedule = os
  .route({
    method: 'POST',
    path: '/v2/bookings/{bookingUid}/reschedule',
    tags: ['Bookings'],
    summary: 'Reschedule a booking',
    description:
      'Reschedule a booking or seated booking\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
    successStatus: 201,
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(RescheduleBookingOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BookingsBookingUidCancel = os
  .route({
    method: 'POST',
    path: '/v2/bookings/{bookingUid}/cancel',
    tags: ['Bookings'],
    summary: 'Cancel a booking',
    description:
      ':bookingUid can be :bookingUid of an usual booking, individual recurrence or recurring booking to cancel all recurrences.\n\n    \nCancelling normal bookings:\n    If the booking is not seated and not recurring, simply pass :bookingUid in the request URL `/bookings/:bookingUid/cancel` and optionally cancellationReason in the request body `{"cancellationReason": "Will travel"}`.\n\n    \nCancelling seated bookings:\n    It is possible to cancel specific seat within a booking as an attendee or all of the seats as the host.\n    \n1. As an attendee - provide :bookingUid in the request URL `/bookings/:bookingUid/cancel` and seatUid in the request body `{"seatUid": "123-123-123"}` . This will remove this particular attendance from the booking.\n    \n2. As the host or org admin of host - host can cancel booking for all attendees aka for every seat, this also applies to org admins. Provide :bookingUid in the request URL `/bookings/:bookingUid/cancel` and cancellationReason in the request body `{"cancellationReason": "Will travel"}` and `Authorization: Bearer token` request header where token is event type owner (host) credential. This will cancel the booking for all attendees.\n\n    \nCancelling recurring seated bookings:\n    For recurring seated bookings it is not possible to cancel all of them with 1 call\n    like with non-seated recurring bookings by providing recurring bookind uid - you have to cancel each recurrence booking by its bookingUid + seatUid.\n\n    If you are cancelling a seated booking for an event type with \'show attendees\' disabled, then to retrieve attendees in the response either set \'show attendees\' to true on event type level or\n    you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(CancelBookingOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BookingsBookingUidMarkAbsent = os
  .route({
    method: 'POST',
    path: '/v2/bookings/{bookingUid}/mark-absent',
    tags: ['Bookings'],
    summary: 'Mark a booking absence',
    description:
      'The provided authorization header refers to the owner of the booking.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BookingsBookingUidReassign = os
  .route({
    method: 'POST',
    path: '/v2/bookings/{bookingUid}/reassign',
    tags: ['Bookings'],
    summary: 'Reassign a booking to auto-selected host',
    description:
      'Currently only supports reassigning host for round robin bookings. The provided authorization header refers to the owner of the booking.\n\n       <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(ReassignBookingOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BookingsBookingUidReassignUserId = os
  .route({
    method: 'POST',
    path: '/v2/bookings/{bookingUid}/reassign/{userId}',
    tags: ['Bookings'],
    summary: 'Reassign a booking to a specific host',
    description:
      'Currently only supports reassigning host for round robin bookings. The provided authorization header refers to the owner of the booking.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
  })
  .input(
    z.object({
      bookingUid: z.string(),
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BookingsBookingUidConfirm = os
  .route({
    method: 'POST',
    path: '/v2/bookings/{bookingUid}/confirm',
    tags: ['Bookings'],
    summary: 'Confirm a booking',
    description:
      'The provided authorization header refers to the owner of the booking.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(GetBookingOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BookingsBookingUidDecline = os
  .route({
    method: 'POST',
    path: '/v2/bookings/{bookingUid}/decline',
    tags: ['Bookings'],
    summary: 'Decline a booking',
    description:
      'The provided authorization header refers to the owner of the booking.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BookingsBookingUidCalendarLinks = os
  .route({
    method: 'GET',
    path: '/v2/bookings/{bookingUid}/calendar-links',
    tags: ['Bookings'],
    summary: "Get 'Add to Calendar' links for a booking",
    description:
      'Retrieve calendar links for a booking that can be used to add the event to various calendar services. Returns links for Google Calendar, Microsoft Office, Microsoft Outlook, and a downloadable ICS file.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(CalendarLinksOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BookingsBookingUidReferences = os
  .route({
    method: 'GET',
    path: '/v2/bookings/{bookingUid}/references',
    tags: ['Bookings'],
    summary: 'Get booking references',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BookingsBookingUidConferencingSessions = os
  .route({
    method: 'GET',
    path: '/v2/bookings/{bookingUid}/conferencing-sessions',
    tags: ['Bookings'],
    summary: 'Get Video Meeting Sessions. Only supported for Cal Video',
    description:
      'Requires authentication and proper authorization. Access is granted if you are the booking organizer, team admin or org admin/owner.\n\n    <Note>cal-api-version: `2024-08-13` is required in the request header.</Note>',
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(GetBookingVideoSessionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2BookingsBookingUidLocation = os
  .route({
    method: 'PATCH',
    path: '/v2/bookings/{bookingUid}/location',
    tags: ['Bookings'],
    summary: 'Update booking location for an existing booking',
    description:
      'Updates the location for an existing booking.\n\n**Integration Fallback Behavior:**\n- **Google Meet**: Requires Google Calendar to be connected. If the booking has no Google Calendar event, it will automatically fall back to Cal Video.\n- **MS Teams**: If Office 365 Calendar is connected, generates the meeting link via calendar. Otherwise, uses the MS Teams video integration directly.\n\n<Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BookingsBookingUidAttendees = os
  .route({
    method: 'GET',
    path: '/v2/bookings/{bookingUid}/attendees',
    tags: ['Bookings / Attendees'],
    summary: 'Get all attendees for a booking',
    description:
      'Retrieve all attendees for a specific booking by its UID.\n    \n    <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n    ',
  })
  .input(z.object({ bookingUid: z.string() }))
  .output(GetBookingAttendeesOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BookingsBookingUidAttendees = os
  .route({
    method: 'POST',
    path: '/v2/bookings/{bookingUid}/attendees',
    tags: ['Bookings / Attendees'],
    summary: 'Add an attendee to a booking',
    description:
      "Add a new attendee to an existing booking by its UID.\n\n      **Side effects:**\n      - The booking's attendee list is updated in the database\n      - The calendar event is updated on connected calendars (Google Calendar, Outlook, etc.) to include the new attendee\n      - An email notification is sent to the new attendee with the booking details\n\n      **Permissions:**\n      - The authenticated user must be either the booking organizer, an existing attendee, or have the `booking.update` permission for the team\n\n      <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n      ",
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BookingsBookingUidAttendeesAttendeeId = os
  .route({
    method: 'GET',
    path: '/v2/bookings/{bookingUid}/attendees/{attendeeId}',
    tags: ['Bookings / Attendees'],
    summary: 'Get a specific attendee for a booking',
    description:
      'Retrieve a specific attendee by their ID for a booking identified by its UID.\n        \n      <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n      ',
  })
  .input(
    z.object({
      bookingUid: z.string(),
      attendeeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(GetBookingAttendeeOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2BookingsBookingUidAttendeesAttendeeId = os
  .route({
    method: 'DELETE',
    path: '/v2/bookings/{bookingUid}/attendees/{attendeeId}',
    tags: ['Bookings / Attendees'],
    summary: 'Remove an attendee from a booking',
    description:
      'Remove an attendee from an existing booking by their attendee ID. The primary attendee (first attendee) cannot be removed — to remove them, cancel the booking instead. The removed attendee will receive a cancellation email notification.\n\n    <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n    ',
  })
  .input(
    z.object({
      bookingUid: z.string(),
      attendeeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(RemoveAttendeeOutput20240813Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BookingsBookingUidGuests = os
  .route({
    method: 'POST',
    path: '/v2/bookings/{bookingUid}/guests',
    tags: ['Bookings / Guests'],
    summary: 'Add guests to an existing booking',
    description:
      'Add one or more guests to an existing booking. Maximum 10 guests per request, with a limit of 30 total guests per booking.\n    \n    **Rate Limiting:**\n    This endpoint is rate limited to 5 requests per minute to prevent abuse.\n    \n    **Email Notifications:**\n    When guests are added, the following notifications are sent (unless disabled by event type settings):\n    \n    - **Organizer & Team Members:** Receive an "Add Guests" notification email informing them that new guests have been added to the booking.\n    \n    - **New Guests:** Receive a "Scheduled Event" email with full booking details and calendar invite. If they have a phone number, they also receive an SMS notification.\n    \n    - **Existing Guests:** Receive an "Add Guests" notification email informing them that additional guests have been added to the booking.\n    \n    <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n    ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsConnections = os
  .route({
    method: 'GET',
    path: '/v2/calendars/connections',
    tags: ['Cal Unified Calendars'],
    summary: 'List calendar connections',
    description:
      'Returns all calendar connections for the authenticated user (Google, Office 365, Apple). Use connectionId in connection-scoped endpoints. Note: Event CRUD (list/create/get/update/delete events) is currently only supported for Google Calendar connections; other types will return 400.',
  })
  .output(ListConnectionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsConnectionsConnectionIdEvents = os
  .route({
    method: 'GET',
    path: '/v2/calendars/connections/{connectionId}/events',
    tags: ['Cal Unified Calendars'],
    summary: 'List events for a connection',
    description:
      'List events in a date range for a specific calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CalendarsConnectionsConnectionIdEvents = os
  .route({
    method: 'POST',
    path: '/v2/calendars/connections/{connectionId}/events',
    tags: ['Cal Unified Calendars'],
    summary: 'Create event on a connection',
    description:
      'Create a new event on the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsConnectionsConnectionIdEventsEventId = os
  .route({
    method: 'GET',
    path: '/v2/calendars/connections/{connectionId}/events/{eventId}',
    tags: ['Cal Unified Calendars'],
    summary: 'Get event for a connection',
    description:
      'Get a single event by ID for the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
  })
  .input(
    z.object({
      connectionId: z.string(),
      eventId: z.string(),
      calendarId: z.string().exactOptional(),
    }),
  )
  .output(GetUnifiedCalendarEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CalendarsConnectionsConnectionIdEventsEventId = os
  .route({
    method: 'DELETE',
    path: '/v2/calendars/connections/{connectionId}/events/{eventId}',
    tags: ['Cal Unified Calendars'],
    summary: 'Delete event for a connection',
    description:
      'Delete/cancel an event on the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
    successStatus: 204,
  })
  .input(
    z.object({
      connectionId: z.string(),
      eventId: z.string(),
      calendarId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CalendarsConnectionsConnectionIdEventsEventId = os
  .route({
    method: 'PATCH',
    path: '/v2/calendars/connections/{connectionId}/events/{eventId}',
    tags: ['Cal Unified Calendars'],
    summary: 'Update event for a connection',
    description:
      'Update an event on the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
  })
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
        .meta({ description: 'End date and time of the calendar event with timezone information' })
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
      status: CalendarEventStatusSchema.exactOptional(),
    }),
  )
  .output(GetUnifiedCalendarEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsConnectionsConnectionIdFreebusy = os
  .route({
    method: 'GET',
    path: '/v2/calendars/connections/{connectionId}/freebusy',
    tags: ['Cal Unified Calendars'],
    summary: 'Get free/busy for a connection',
    description: 'Get busy time slots for the specified calendar connection.',
  })
  .input(
    z.object({
      connectionId: z.string(),
      from: z.string().meta({ examples: ['2026-03-10'] }),
      to: z.string().meta({ examples: ['2026-03-10'] }),
      timeZone: z.string().exactOptional(),
    }),
  )
  .output(GetBusyTimesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsCalendarEventsEventUid = os
  .route({
    method: 'GET',
    path: '/v2/calendars/{calendar}/events/{eventUid}',
    tags: ['Cal Unified Calendars'],
    summary: 'Get meeting details from calendar',
    description:
      'Returns detailed information about a meeting including attendance metrics. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use GET /connections/{connectionId}/events/{eventId}.',
  })
  .input(z.object({ calendar: z.literal('google'), eventUid: z.string() }))
  .output(GetUnifiedCalendarEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CalendarsCalendarEventsEventUid = os
  .route({
    method: 'DELETE',
    path: '/v2/calendars/{calendar}/events/{eventUid}',
    tags: ['Cal Unified Calendars'],
    summary: 'Delete a calendar event',
    description:
      "Delete/cancel an event on the authenticated user's calendar. Currently only Google Calendar is supported.",
    successStatus: 204,
  })
  .input(z.object({ calendar: z.enum(['google', 'office365', 'apple']), eventUid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CalendarsCalendarEventsEventUid = os
  .route({
    method: 'PATCH',
    path: '/v2/calendars/{calendar}/events/{eventUid}',
    tags: ['Cal Unified Calendars'],
    summary: 'Update meeting details in calendar',
    description:
      'Updates event information in the specified calendar provider. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use PATCH /connections/{connectionId}/events/{eventId}.',
  })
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
        .meta({ description: 'End date and time of the calendar event with timezone information' })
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
      status: CalendarEventStatusSchema.exactOptional(),
    }),
  )
  .output(GetUnifiedCalendarEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsCalendarEventEventUid = os
  .route({
    method: 'GET',
    path: '/v2/calendars/{calendar}/event/{eventUid}',
    tags: ['Cal Unified Calendars'],
    summary: 'Get meeting details from calendar',
    description:
      'Returns detailed information about a meeting including attendance metrics. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use GET /connections/{connectionId}/events/{eventId}.',
  })
  .input(z.object({ calendar: z.literal('google'), eventUid: z.string() }))
  .output(GetUnifiedCalendarEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CalendarsCalendarEventEventUid = os
  .route({
    method: 'PATCH',
    path: '/v2/calendars/{calendar}/event/{eventUid}',
    tags: ['Cal Unified Calendars'],
    summary: 'Update meeting details in calendar',
    description:
      'Updates event information in the specified calendar provider. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use PATCH /connections/{connectionId}/events/{eventId}.',
  })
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
        .meta({ description: 'End date and time of the calendar event with timezone information' })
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
      status: CalendarEventStatusSchema.exactOptional(),
    }),
  )
  .output(GetUnifiedCalendarEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsCalendarEvents = os
  .route({
    method: 'GET',
    path: '/v2/calendars/{calendar}/events',
    tags: ['Cal Unified Calendars'],
    summary: 'List calendar events',
    description:
      "List events in a date range for the authenticated user's calendar. Currently only Google Calendar is supported.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CalendarsCalendarEvents = os
  .route({
    method: 'POST',
    path: '/v2/calendars/{calendar}/events',
    tags: ['Cal Unified Calendars'],
    summary: 'Create a calendar event',
    description:
      "Create a new event on the authenticated user's calendar. Currently only Google Calendar is supported.",
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsCalendarFreebusy = os
  .route({
    method: 'GET',
    path: '/v2/calendars/{calendar}/freebusy',
    tags: ['Cal Unified Calendars'],
    summary: 'Get free/busy times',
    description:
      "Get busy time slots for the authenticated user's selected calendars in the given date range. Currently only Google Calendar is supported.",
  })
  .input(
    z.object({
      calendar: z.enum(['google', 'office365', 'apple']),
      from: z.string().meta({ examples: ['2026-03-10'] }),
      to: z.string().meta({ examples: ['2026-03-10'] }),
      timeZone: z.string().exactOptional(),
    }),
  )
  .output(GetBusyTimesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CalendarsIcsFeedSave = os
  .route({
    method: 'POST',
    path: '/v2/calendars/ics-feed/save',
    tags: ['Calendars'],
    summary: 'Save an ICS feed',
    successStatus: 201,
  })
  .input(CreateIcsFeedInputDtoSchema)
  .output(CreateIcsFeedOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsIcsFeedCheck = os
  .route({
    method: 'GET',
    path: '/v2/calendars/ics-feed/check',
    tags: ['Calendars'],
    summary: 'Check an ICS feed',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsBusyTimes = os
  .route({
    method: 'GET',
    path: '/v2/calendars/busy-times',
    tags: ['Calendars'],
    summary: 'Get busy times',
    description:
      'Get busy times from a calendar. Example request URL is `https://api.cal.com/v2/calendars/busy-times?timeZone=Europe%2FMadrid&dateFrom=2024-12-18&dateTo=2024-12-18&calendarsToLoad[0][credentialId]=135&calendarsToLoad[0][externalId]=skrauciz%40gmail.com`. Note: loggedInUsersTz is deprecated, use timeZone instead.',
  })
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
      credentialId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      externalId: z.string(),
    }),
  )
  .output(GetBusyTimesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Calendars = os
  .route({
    method: 'GET',
    path: '/v2/calendars',
    tags: ['Calendars'],
    summary: 'Get all calendars',
  })
  .output(ConnectedCalendarsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsCalendarConnect = os
  .route({
    method: 'GET',
    path: '/v2/calendars/{calendar}/connect',
    tags: ['Calendars'],
    summary: 'Get OAuth connect URL',
  })
  .input(
    z.object({
      calendar: z.enum(['office365', 'google']),
      isDryRun: z.stringbool(),
      redir: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsCalendarSave = os
  .route({
    method: 'GET',
    path: '/v2/calendars/{calendar}/save',
    tags: ['Calendars'],
    summary: 'Save Google or Outlook calendar credentials',
  })
  .input(
    z.object({ calendar: z.enum(['office365', 'google']), state: z.string(), code: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CalendarsCalendarCredentials = os
  .route({
    method: 'POST',
    path: '/v2/calendars/{calendar}/credentials',
    tags: ['Calendars'],
    summary: 'Save Apple calendar credentials',
    successStatus: 201,
  })
  .input(z.object({ calendar: z.literal('apple'), username: z.string(), password: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CalendarsCalendarCheck = os
  .route({
    method: 'GET',
    path: '/v2/calendars/{calendar}/check',
    tags: ['Calendars'],
    summary: 'Check a calendar connection',
  })
  .input(z.object({ calendar: z.enum(['apple', 'google', 'office365']) }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CalendarsCalendarDisconnect = os
  .route({
    method: 'POST',
    path: '/v2/calendars/{calendar}/disconnect',
    tags: ['Calendars'],
    summary: 'Disconnect a calendar',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ConferencingAppConnect = os
  .route({
    method: 'POST',
    path: '/v2/conferencing/{app}/connect',
    tags: ['Conferencing'],
    summary: 'Connect your conferencing application',
  })
  .input(z.object({ app: z.literal('google-meet') }))
  .output(ConferencingAppOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ConferencingAppOauthAuthUrl = os
  .route({
    method: 'GET',
    path: '/v2/conferencing/{app}/oauth/auth-url',
    tags: ['Conferencing'],
    summary: 'Get OAuth conferencing app auth URL',
  })
  .input(
    z.object({
      app: z.enum(['zoom', 'msteams']),
      returnTo: z.string(),
      onErrorReturnTo: z.string(),
    }),
  )
  .output(GetConferencingAppsOauthUrlResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ConferencingAppOauthCallback = os
  .route({
    method: 'GET',
    path: '/v2/conferencing/{app}/oauth/callback',
    tags: ['Conferencing'],
    summary: 'Conferencing app OAuth callback',
  })
  .input(z.object({ app: z.enum(['zoom', 'msteams']), state: z.string(), code: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Conferencing = os
  .route({
    method: 'GET',
    path: '/v2/conferencing',
    tags: ['Conferencing'],
    summary: 'List your conferencing applications',
  })
  .output(ConferencingAppsOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ConferencingAppDefault = os
  .route({
    method: 'POST',
    path: '/v2/conferencing/{app}/default',
    tags: ['Conferencing'],
    summary: 'Set your default conferencing application',
  })
  .input(z.object({ app: z.enum(['google-meet', 'zoom', 'msteams', 'daily-video']) }))
  .output(SetDefaultConferencingAppOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ConferencingDefault = os
  .route({
    method: 'GET',
    path: '/v2/conferencing/default',
    tags: ['Conferencing'],
    summary: 'Get your default conferencing application',
  })
  .output(GetDefaultConferencingAppOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ConferencingAppDisconnect = os
  .route({
    method: 'DELETE',
    path: '/v2/conferencing/{app}/disconnect',
    tags: ['Conferencing'],
    summary: 'Disconnect your conferencing application',
  })
  .input(z.object({ app: z.enum(['google-meet', 'zoom', 'msteams']) }))
  .output(DisconnectConferencingAppOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OauthClientsClientIdUsers = os
  .route({
    method: 'GET',
    path: '/v2/oauth-clients/{clientId}/users',
    tags: ['Deprecated: Platform / Managed Users'],
    summary: 'Get all managed users',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(
    z.object({
      clientId: z.string(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      emails: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: ['?emails=email1@example.com,email2@example.com'] })
        .exactOptional(),
    }),
  )
  .output(GetManagedUsersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2OauthClientsClientIdUsers = os
  .route({
    method: 'POST',
    path: '/v2/oauth-clients/{clientId}/users',
    tags: ['Deprecated: Platform / Managed Users'],
    summary: 'Create a managed user',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
    successStatus: 201,
  })
  .input(
    z.object({
      clientId: z.string(),
      email: z.string().meta({ examples: ['alice@example.com'] }),
      name: z
        .string()
        .meta({ description: "Managed user's name is used in emails", examples: ['Alice Smith'] }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OauthClientsClientIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/v2/oauth-clients/{clientId}/users/{userId}',
    tags: ['Deprecated: Platform / Managed Users'],
    summary: 'Get a managed user',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(
    z.object({
      clientId: z.string(),
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(GetManagedUserOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2OauthClientsClientIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/v2/oauth-clients/{clientId}/users/{userId}',
    tags: ['Deprecated: Platform / Managed Users'],
    summary: 'Delete a managed user',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(
    z.object({
      clientId: z.string(),
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(GetManagedUserOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2OauthClientsClientIdUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/v2/oauth-clients/{clientId}/users/{userId}',
    tags: ['Deprecated: Platform / Managed Users'],
    summary: 'Update a managed user',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(
    z.object({
      clientId: z.string(),
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2OauthClientsClientIdUsersUserIdForceRefresh = os
  .route({
    method: 'POST',
    path: '/v2/oauth-clients/{clientId}/users/{userId}/force-refresh',
    tags: ['Deprecated: Platform / Managed Users'],
    summary: 'Force refresh tokens',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning> If you have lost managed user access or refresh token, then you can get new ones by using OAuth credentials. Access token is valid for 60 minutes and refresh token for 1 year. Make sure to store them in your database, for example, in your User database model `calAccessToken` and `calRefreshToken` fields.\nResponse also contains `accessTokenExpiresAt` and `refreshTokenExpiresAt` fields, but if you decode the jwt token the payload will contain `clientId` (OAuth client ID), `ownerId` (user to whom token belongs ID), `iat` (issued at time) and `expiresAt` (when does the token expire) fields.',
  })
  .input(
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      clientId: z.string(),
    }),
  )
  .output(KeysResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2OauthClientIdRefresh = os
  .route({
    method: 'POST',
    path: '/v2/oauth/{clientId}/refresh',
    tags: ['Deprecated: Platform / Managed Users'],
    summary: 'Refresh managed user tokens',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning> If managed user access token is expired then get a new one using this endpoint - it will also refresh the refresh token, because we use\n    "refresh token rotation" mechanism. Access token is valid for 60 minutes and refresh token for 1 year. Make sure to store them in your database, for example, in your User database model `calAccessToken` and `calRefreshToken` fields.\nResponse also contains `accessTokenExpiresAt` and `refreshTokenExpiresAt` fields, but if you decode the jwt token the payload will contain `clientId` (OAuth client ID), `ownerId` (user to whom token belongs ID), `iat` (issued at time) and `expiresAt` (when does the token expire) fields.',
  })
  .input(
    z.object({
      clientId: z.string(),
      refreshToken: z.string().meta({ description: "Managed user's refresh token." }),
    }),
  )
  .output(KeysResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OauthClientsClientIdWebhooks = os
  .route({
    method: 'GET',
    path: '/v2/oauth-clients/{clientId}/webhooks',
    tags: ['Deprecated: Platform / Webhooks'],
    summary: 'Get all webhooks',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(
    z.object({
      clientId: z.string(),
      take: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(250),
        )
        .default(250)
        .meta({ examples: [25] })
        .exactOptional(),
      skip: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(OAuthClientWebhooksOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2OauthClientsClientIdWebhooks = os
  .route({
    method: 'POST',
    path: '/v2/oauth-clients/{clientId}/webhooks',
    tags: ['Deprecated: Platform / Webhooks'],
    summary: 'Create a webhook',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2OauthClientsClientIdWebhooks = os
  .route({
    method: 'DELETE',
    path: '/v2/oauth-clients/{clientId}/webhooks',
    tags: ['Deprecated: Platform / Webhooks'],
    summary: 'Delete all webhooks',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(z.object({ clientId: z.string() }))
  .output(DeleteManyWebhooksOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OauthClientsClientIdWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/v2/oauth-clients/{clientId}/webhooks/{webhookId}',
    tags: ['Deprecated: Platform / Webhooks'],
    summary: 'Get a webhook',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(z.object({ webhookId: z.string(), clientId: z.string() }))
  .output(OAuthClientWebhookOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2OauthClientsClientIdWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/v2/oauth-clients/{clientId}/webhooks/{webhookId}',
    tags: ['Deprecated: Platform / Webhooks'],
    summary: 'Delete a webhook',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(z.object({ webhookId: z.string(), clientId: z.string() }))
  .output(OAuthClientWebhookOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2OauthClientsClientIdWebhooksWebhookId = os
  .route({
    method: 'PATCH',
    path: '/v2/oauth-clients/{clientId}/webhooks/{webhookId}',
    tags: ['Deprecated: Platform / Webhooks'],
    summary: 'Update a webhook',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OauthClients = os
  .route({
    method: 'GET',
    path: '/v2/oauth-clients',
    tags: ['Deprecated: Platform OAuth Clients'],
    summary: 'Get all OAuth clients',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .output(GetOAuthClientsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2OauthClients = os
  .route({
    method: 'POST',
    path: '/v2/oauth-clients',
    tags: ['Deprecated: Platform OAuth Clients'],
    summary: 'Create an OAuth client',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
    successStatus: 201,
    successDescription: 'Create an OAuth client',
  })
  .input(CreateOAuthClientInputSchema)
  .output(CreateOAuthClientResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OauthClientsClientId = os
  .route({
    method: 'GET',
    path: '/v2/oauth-clients/{clientId}',
    tags: ['Deprecated: Platform OAuth Clients'],
    summary: 'Get an OAuth client',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(z.object({ clientId: z.string() }))
  .output(GetOAuthClientResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2OauthClientsClientId = os
  .route({
    method: 'DELETE',
    path: '/v2/oauth-clients/{clientId}',
    tags: ['Deprecated: Platform OAuth Clients'],
    summary: 'Delete an OAuth client',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
  .input(z.object({ clientId: z.string() }))
  .output(GetOAuthClientResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2OauthClientsClientId = os
  .route({
    method: 'PATCH',
    path: '/v2/oauth-clients/{clientId}',
    tags: ['Deprecated: Platform OAuth Clients'],
    summary: 'Update an OAuth client',
    description:
      '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2DestinationCalendars = os
  .route({
    method: 'PUT',
    path: '/v2/destination-calendars',
    tags: ['Destination Calendars'],
    summary: 'Update destination calendars',
  })
  .input(DestinationCalendarsInputBodyDtoSchema)
  .output(DestinationCalendarsOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EventTypes = os
  .route({
    method: 'GET',
    path: '/v2/event-types',
    tags: ['Event Types'],
    summary: 'Get all event types',
    description:
      'Hidden event types are returned only if authentication is provided and it belongs to the event type owner.\n      \n      Use the optional `sortCreatedAt` query parameter to order results by creation date (by ID). Accepts "asc" (oldest first) or "desc" (newest first). When not provided, no explicit ordering is applied.\n      \n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
  })
  .input(
    z.object({
      username: z.string().exactOptional(),
      eventSlug: z.string().exactOptional(),
      usernames: z.string().exactOptional(),
      orgSlug: z.string().exactOptional(),
      orgId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      sortCreatedAt: z.enum(['asc', 'desc']).exactOptional(),
    }),
  )
  .output(GetEventTypesOutput20240614Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2EventTypes = os
  .route({
    method: 'POST',
    path: '/v2/event-types',
    tags: ['Event Types'],
    summary: 'Create an event type',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
    successStatus: 201,
  })
  .input(CreateEventTypeInput20240614Schema)
  .output(CreateEventTypeOutput20240614Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EventTypesEventTypeId = os
  .route({
    method: 'GET',
    path: '/v2/event-types/{eventTypeId}',
    tags: ['Event Types'],
    summary: 'Get an event type',
    description:
      "<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    \n    Access control: This endpoint fetches an event type by ID and returns it only if the authenticated user is authorized. Authorization is granted to:\n    - System admins\n    - The event type owner\n    - Hosts of the event type or users assigned to the event type\n    - Team admins/owners of the team that owns the team event type\n    - Organization admins/owners of the event type owner's organization\n    - Organization admins/owners of the team's parent organization\n\n    Note: Update and delete endpoints remain restricted to the event type owner only.",
  })
  .input(z.object({ eventTypeId: z.string() }))
  .output(GetEventTypeOutput20240614Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2EventTypesEventTypeId = os
  .route({
    method: 'DELETE',
    path: '/v2/event-types/{eventTypeId}',
    tags: ['Event Types'],
    summary: 'Delete an event type',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
  .input(
    z.object({
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(DeleteEventTypeOutput20240614Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2EventTypesEventTypeId = os
  .route({
    method: 'PATCH',
    path: '/v2/event-types/{eventTypeId}',
    tags: ['Event Types'],
    summary: 'Update an event type',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
  .input(
    z.object({
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
          description: 'Limit the number of active bookings a booker can make for this event type.',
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
        .meta({ description: 'Offset timeslots shown to bookers by a specified number of minutes' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EventTypesEventTypeIdWebhooks = os
  .route({
    method: 'GET',
    path: '/v2/event-types/{eventTypeId}/webhooks',
    tags: ['Event Types / Webhooks'],
    summary: 'Get all webhooks',
  })
  .input(
    z.object({
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      take: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(250),
        )
        .default(250)
        .meta({ examples: [25] })
        .exactOptional(),
      skip: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(EventTypeWebhooksOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2EventTypesEventTypeIdWebhooks = os
  .route({
    method: 'POST',
    path: '/v2/event-types/{eventTypeId}/webhooks',
    tags: ['Event Types / Webhooks'],
    summary: 'Create a webhook',
    successStatus: 201,
  })
  .input(
    z.object({
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2EventTypesEventTypeIdWebhooks = os
  .route({
    method: 'DELETE',
    path: '/v2/event-types/{eventTypeId}/webhooks',
    tags: ['Event Types / Webhooks'],
    summary: 'Delete all webhooks',
  })
  .input(
    z.object({
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(DeleteManyWebhooksOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EventTypesEventTypeIdWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/v2/event-types/{eventTypeId}/webhooks/{webhookId}',
    tags: ['Event Types / Webhooks'],
    summary: 'Get a webhook',
  })
  .input(
    z.object({
      webhookId: z.string(),
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(EventTypeWebhookOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2EventTypesEventTypeIdWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/v2/event-types/{eventTypeId}/webhooks/{webhookId}',
    tags: ['Event Types / Webhooks'],
    summary: 'Delete a webhook',
  })
  .input(
    z.object({
      webhookId: z.string(),
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(EventTypeWebhookOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2EventTypesEventTypeIdWebhooksWebhookId = os
  .route({
    method: 'PATCH',
    path: '/v2/event-types/{eventTypeId}/webhooks/{webhookId}',
    tags: ['Event Types / Webhooks'],
    summary: 'Update a webhook',
  })
  .input(
    z.object({
      webhookId: z.string(),
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EventTypesEventTypeIdPrivateLinks = os
  .route({
    method: 'GET',
    path: '/v2/event-types/{eventTypeId}/private-links',
    tags: ['Event Types Private Links'],
    summary: 'Get all private links for an event type',
  })
  .input(
    z.object({
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(GetPrivateLinksOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2EventTypesEventTypeIdPrivateLinks = os
  .route({
    method: 'POST',
    path: '/v2/event-types/{eventTypeId}/private-links',
    tags: ['Event Types Private Links'],
    summary: 'Create a private link for an event type',
    successStatus: 201,
  })
  .input(
    z.object({
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2EventTypesEventTypeIdPrivateLinksLinkId = os
  .route({
    method: 'DELETE',
    path: '/v2/event-types/{eventTypeId}/private-links/{linkId}',
    tags: ['Event Types Private Links'],
    summary: 'Delete a private link for an event type',
  })
  .input(
    z.object({
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      linkId: z.string(),
    }),
  )
  .output(DeletePrivateLinkOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2EventTypesEventTypeIdPrivateLinksLinkId = os
  .route({
    method: 'PATCH',
    path: '/v2/event-types/{eventTypeId}/private-links/{linkId}',
    tags: ['Event Types Private Links'],
    summary: 'Update a private link for an event type',
  })
  .input(
    z.object({
      eventTypeId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Me = os
  .route({ method: 'GET', path: '/v2/me', tags: ['Me'], summary: 'Get my profile' })
  .output(GetMeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2Me = os
  .route({
    method: 'PATCH',
    path: '/v2/me',
    tags: ['Me'],
    summary: 'Update my profile',
    description:
      "Updates the authenticated user's profile. Email changes require verification and the primary email stays unchanged until verification completes, unless the new email is already a verified secondary email or the user is platform-managed.",
  })
  .input(UpdateManagedUserInputSchema)
  .output(UpdateMeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AuthOauth2ClientsClientId = os
  .route({
    method: 'GET',
    path: '/v2/auth/oauth2/clients/{clientId}',
    tags: ['OAuth2'],
    summary: 'Get OAuth2 client',
    description: 'Returns the OAuth2 client information for the given client ID',
  })
  .input(z.object({ clientId: z.string() }))
  .output(OAuth2ClientResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AuthOauth2Token = os
  .route({
    method: 'POST',
    path: '/v2/auth/oauth2/token',
    tags: ['OAuth2'],
    summary: 'Exchange authorization code or refresh token for tokens',
    description:
      "RFC 6749-compliant token endpoint. Pass client_id in the request body (Section 2.3.1). Use grant_type 'authorization_code' to exchange an auth code for tokens, or 'refresh_token' to refresh an access token. Accepts both application/x-www-form-urlencoded (standard per RFC 6749 Section 4.1.3) and application/json content types.",
  })
  .input(
    z.xor([
      OAuth2ExchangeConfidentialInputSchema,
      OAuth2ExchangePublicInputSchema,
      OAuth2RefreshConfidentialInputSchema,
      OAuth2RefreshPublicInputSchema,
    ]),
  )
  .output(OAuth2TokensDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Schedules = os
  .route({
    method: 'GET',
    path: '/v2/schedules',
    tags: ['Schedules'],
    summary: 'Get all schedules',
    description:
      'Get all schedules of the authenticated user.\n    \n     <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
  })
  .output(GetSchedulesOutput20240611Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Schedules = os
  .route({
    method: 'POST',
    path: '/v2/schedules',
    tags: ['Schedules'],
    summary: 'Create a schedule',
    description:
      '\n      Create a schedule for the authenticated user.\n\n      The point of creating schedules is for event types to be available at specific times.\n\n      The first goal of schedules is to have a default schedule. If you are platform customer and created managed users, then it is important to note that each managed user should have a default schedule.\n      1. If you passed `timeZone` when creating managed user, then the default schedule from Monday to Friday from 9AM to 5PM will be created with that timezone. The managed user can then change the default schedule via the `AvailabilitySettings` atom.\n      2. If you did not, then we assume you want the user to have this specific schedule right away. You should create a default schedule by specifying\n      `"isDefault": true` in the request body. Until the user has a default schedule the user can\'t be booked nor manage their schedule via the AvailabilitySettings atom.\n\n      The second goal of schedules is to create another schedule that event types can point to. This is useful for when an event is booked because availability is not checked against the default schedule but instead against that specific schedule.\n      After creating a non-default schedule, you can update an event type to point to that schedule via the PATCH `event-types/{eventTypeId}` endpoint.\n\n      When specifying start time and end time for each day use the 24 hour format e.g. 08:00, 15:00 etc.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
    successStatus: 201,
  })
  .input(CreateScheduleInput20240611Schema)
  .output(CreateScheduleOutput20240611Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SchedulesDefault = os
  .route({
    method: 'GET',
    path: '/v2/schedules/default',
    tags: ['Schedules'],
    summary: 'Get default schedule',
    description:
      'Get the default schedule of the authenticated user.\n    \n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
  })
  .output(GetDefaultScheduleOutput20240611Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SchedulesScheduleId = os
  .route({
    method: 'GET',
    path: '/v2/schedules/{scheduleId}',
    tags: ['Schedules'],
    summary: 'Get a schedule',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
  .input(
    z.object({
      scheduleId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(GetScheduleOutput20240611Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2SchedulesScheduleId = os
  .route({
    method: 'DELETE',
    path: '/v2/schedules/{scheduleId}',
    tags: ['Schedules'],
    summary: 'Delete a schedule',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
  .input(
    z.object({
      scheduleId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(DeleteScheduleOutput20240611Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2SchedulesScheduleId = os
  .route({
    method: 'PATCH',
    path: '/v2/schedules/{scheduleId}',
    tags: ['Schedules'],
    summary: 'Update a schedule',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SelectedCalendars = os
  .route({
    method: 'POST',
    path: '/v2/selected-calendars',
    tags: ['Selected Calendars'],
    summary: 'Add a selected calendar',
    successStatus: 201,
  })
  .input(SelectedCalendarsInputDtoSchema)
  .output(SelectedCalendarOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2SelectedCalendars = os
  .route({
    method: 'DELETE',
    path: '/v2/selected-calendars',
    tags: ['Selected Calendars'],
    summary: 'Delete a selected calendar',
  })
  .input(
    z.object({
      integration: z.string(),
      externalId: z.string(),
      credentialId: z.string(),
      delegationCredentialId: z.string().exactOptional(),
    }),
  )
  .output(SelectedCalendarOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Slots = os
  .route({
    method: 'GET',
    path: '/v2/slots',
    tags: ['Slots'],
    summary: 'Get available time slots for an event type',
    description:
      "\n      There are 4 ways to get available slots for event type of an individual user:\n\n      1. By event type id. Example '/v2/slots?eventTypeId=10&start=2050-09-05&end=2050-09-06&timeZone=Europe/Rome'\n\n      2. By event type slug + username. Example '/v2/slots?eventTypeSlug=intro&username=bob&start=2050-09-05&end=2050-09-06'\n\n      3. By event type slug + username + organization slug when searching within an organization. Example '/v2/slots?organizationSlug=org-slug&eventTypeSlug=intro&username=bob&start=2050-09-05&end=2050-09-06'\n\n      4. By usernames only (used for dynamic event type - there is no specific event but you want to know when 2 or more people are available). Example '/v2/slots?usernames=alice,bob&username=bob&organizationSlug=org-slug&start=2050-09-05&end=2050-09-06'. As you see you also need to provide the slug of the organization to which each user in the 'usernames' array belongs.\n\n      And 3 ways to get available slots for team event type:\n\n      1. By team event type id. Example '/v2/slots?eventTypeId=10&start=2050-09-05&end=2050-09-06&timeZone=Europe/Rome'.\n         **Note for managed event types**: Managed event types are templates that create individual child event types for each team member. You cannot fetch slots for the parent managed event type directly. Instead, you must:\n         - Find the child event type IDs (the ones assigned to specific users)\n         - Use those child event type IDs to fetch slots as individual user event types using as described in the individual user section above.\n\n      2. By team event type slug + team slug. Example '/v2/slots?eventTypeSlug=intro&teamSlug=team-slug&start=2050-09-05&end=2050-09-06'\n\n      3. By team event type slug + team slug + organization slug when searching within an organization. Example '/v2/slots?organizationSlug=org-slug&eventTypeSlug=intro&teamSlug=team-slug&start=2050-09-05&end=2050-09-06'\n\n      All of them require \"start\" and \"end\" query parameters which define the time range for which available slots should be checked.\n      Optional parameters are:\n      - timeZone: Time zone in which the available slots should be returned. Defaults to UTC.\n      - duration: Only use for event types that allow multiple durations or for dynamic event types. If not passed for multiple duration event types defaults to default duration. For dynamic event types defaults to 30 aka each returned slot is 30 minutes long. So duration=60 means that returned slots will be each 60 minutes long.\n      - format: Format of the slots. By default return is an object where each key is date and value is array of slots as string. If you want to get start and end of each slot use \"range\" as value.\n      - bookingUidToReschedule: When rescheduling an existing booking, provide the booking's unique identifier to exclude its time slot from busy time calculations. This ensures the original booking time appears as available for rescheduling.\n\n       <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
    successDescription:
      'A map of available slots indexed by date, where each date is associated with an array of time slots. If format=range is specified, each slot will be an object with start and end properties denoting start and end of the slot.\n      For seated slots each object will have attendeesCount and bookingUid properties.\n      If no slots are available, the data field will be an empty object {}.',
  })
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
          z.array(z.object({ start: z.string().exactOptional(), end: z.string().exactOptional() })),
        )
        .meta({
          examples: [
            {
              status: 'success',
              data: {
                '2050-09-05': [
                  { start: '2050-09-05T09:00:00.000+02:00', end: '2050-09-05T10:00:00.000+02:00' },
                  { start: '2050-09-05T10:00:00.000+02:00', end: '2050-09-05T11:00:00.000+02:00' },
                ],
                '2050-09-06': [
                  { start: '2050-09-06T09:00:00.000+02:00', end: '2050-09-06T10:00:00.000+02:00' },
                  { start: '2050-09-06T10:00:00.000+02:00', end: '2050-09-06T11:00:00.000+02:00' },
                ],
              },
            },
          ],
        }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SlotsReservations = os
  .route({
    method: 'POST',
    path: '/v2/slots/reservations',
    tags: ['Slots'],
    summary: 'Reserve a slot',
    description:
      'Make a slot not available for others to book for a certain period of time. If you authenticate using oAuth credentials, api key or access token\n    then you can also specify custom duration for how long the slot should be reserved for (defaults to 5 minutes).\n    \n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>    \n    ',
    successStatus: 201,
  })
  .input(ReserveSlotInput20240904Schema)
  .output(ReserveSlotOutputResponse20240904Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SlotsReservationsUid = os
  .route({
    method: 'GET',
    path: '/v2/slots/reservations/{uid}',
    tags: ['Slots'],
    summary: 'Get reserved slot',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
  .input(z.object({ uid: z.string() }))
  .output(GetReservedSlotOutput20240904Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2SlotsReservationsUid = os
  .route({
    method: 'DELETE',
    path: '/v2/slots/reservations/{uid}',
    tags: ['Slots'],
    summary: 'Delete a reserved slot',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
  .input(z.object({ uid: z.string() }))
  .output(z.object({}).meta({ examples: [{ status: 'success' }] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2SlotsReservationsUid = os
  .route({
    method: 'PATCH',
    path: '/v2/slots/reservations/{uid}',
    tags: ['Slots'],
    summary: 'Update a reserved slot',
    description:
      '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StripeConnect = os
  .route({
    method: 'GET',
    path: '/v2/stripe/connect',
    tags: ['Stripe'],
    summary: 'Get Stripe connect URL',
  })
  .output(StripConnectOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StripeSave = os
  .route({
    method: 'GET',
    path: '/v2/stripe/save',
    tags: ['Stripe'],
    summary: 'Save Stripe credentials',
  })
  .input(z.object({ state: z.string(), code: z.string() }))
  .output(StripCredentialsSaveOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2StripeCheck = os
  .route({
    method: 'GET',
    path: '/v2/stripe/check',
    tags: ['Stripe'],
    summary: 'Check Stripe connection',
  })
  .output(StripCredentialsCheckOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VerifiedResourcesEmailsVerificationCodeRequest = os
  .route({
    method: 'POST',
    path: '/v2/verified-resources/emails/verification-code/request',
    tags: ['Verified Resources'],
    summary: 'Request email verification code',
    description: 'Sends a verification code to the email',
  })
  .input(RequestEmailVerificationInputSchema)
  .output(RequestEmailVerificationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VerifiedResourcesPhonesVerificationCodeRequest = os
  .route({
    method: 'POST',
    path: '/v2/verified-resources/phones/verification-code/request',
    tags: ['Verified Resources'],
    summary: 'Request phone number verification code',
    description: 'Sends a verification code to the phone number',
  })
  .input(RequestPhoneVerificationInputSchema)
  .output(RequestPhoneVerificationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VerifiedResourcesEmailsVerificationCodeVerify = os
  .route({
    method: 'POST',
    path: '/v2/verified-resources/emails/verification-code/verify',
    tags: ['Verified Resources'],
    summary: 'Verify an email',
    description: 'Use code to verify an email',
  })
  .input(VerifyEmailInputSchema)
  .output(UserVerifiedEmailOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2VerifiedResourcesPhonesVerificationCodeVerify = os
  .route({
    method: 'POST',
    path: '/v2/verified-resources/phones/verification-code/verify',
    tags: ['Verified Resources'],
    summary: 'Verify a phone number',
    description: 'Use code to verify a phone number',
  })
  .input(VerifyPhoneInputSchema)
  .output(UserVerifiedPhoneOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VerifiedResourcesEmails = os
  .route({
    method: 'GET',
    path: '/v2/verified-resources/emails',
    tags: ['Verified Resources'],
    summary: 'Get list of verified emails',
  })
  .input(
    z.object({
      take: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(250),
        )
        .default(250)
        .meta({ examples: [25] })
        .exactOptional(),
      skip: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(UserVerifiedEmailsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VerifiedResourcesPhones = os
  .route({
    method: 'GET',
    path: '/v2/verified-resources/phones',
    tags: ['Verified Resources'],
    summary: 'Get list of verified phone numbers',
  })
  .input(
    z.object({
      take: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(250),
        )
        .default(250)
        .meta({ examples: [25] })
        .exactOptional(),
      skip: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(UserVerifiedPhonesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VerifiedResourcesEmailsId = os
  .route({
    method: 'GET',
    path: '/v2/verified-resources/emails/{id}',
    tags: ['Verified Resources'],
    summary: 'Get verified email by id',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(UserVerifiedEmailOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VerifiedResourcesPhonesId = os
  .route({
    method: 'GET',
    path: '/v2/verified-resources/phones/{id}',
    tags: ['Verified Resources'],
    summary: 'Get verified phone number by id',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(UserVerifiedPhoneOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Webhooks = os
  .route({
    method: 'GET',
    path: '/v2/webhooks',
    tags: ['Webhooks'],
    summary: 'Get all webhooks',
    description: 'Gets a paginated list of webhooks for the authenticated user.',
  })
  .input(
    z.object({
      take: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(250),
        )
        .default(250)
        .meta({ examples: [25] })
        .exactOptional(),
      skip: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(UserWebhooksOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Webhooks = os
  .route({
    method: 'POST',
    path: '/v2/webhooks',
    tags: ['Webhooks'],
    summary: 'Create a webhook',
    successStatus: 201,
  })
  .input(CreateWebhookInputDtoSchema)
  .output(UserWebhookOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/v2/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Get a webhook',
  })
  .input(z.object({ webhookId: z.string() }))
  .output(UserWebhookOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/v2/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook',
  })
  .input(z.object({ webhookId: z.string() }))
  .output(UserWebhookOutputResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2WebhooksWebhookId = os
  .route({
    method: 'PATCH',
    path: '/v2/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Update a webhook',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
