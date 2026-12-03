import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2ApiKeysRefresh = os.postV2ApiKeysRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Bookings = os.getV2Bookings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Bookings = os.postV2Bookings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BookingsBySeatSeatUid = os.getV2BookingsBySeatSeatUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BookingsBookingUid = os.getV2BookingsBookingUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BookingsBookingUidRecordings = os.getV2BookingsBookingUidRecordings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BookingsBookingUidTranscripts = os.getV2BookingsBookingUidTranscripts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2BookingsBookingUidReschedule = os.postV2BookingsBookingUidReschedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2BookingsBookingUidCancel = os.postV2BookingsBookingUidCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2BookingsBookingUidMarkAbsent = os.postV2BookingsBookingUidMarkAbsent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2BookingsBookingUidReassign = os.postV2BookingsBookingUidReassign.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2BookingsBookingUidReassignUserId =
  os.postV2BookingsBookingUidReassignUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2BookingsBookingUidConfirm = os.postV2BookingsBookingUidConfirm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2BookingsBookingUidDecline = os.postV2BookingsBookingUidDecline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BookingsBookingUidCalendarLinks = os.getV2BookingsBookingUidCalendarLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BookingsBookingUidReferences = os.getV2BookingsBookingUidReferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BookingsBookingUidConferencingSessions =
  os.getV2BookingsBookingUidConferencingSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2BookingsBookingUidLocation = os.patchV2BookingsBookingUidLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BookingsBookingUidAttendees = os.getV2BookingsBookingUidAttendees.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2BookingsBookingUidAttendees = os.postV2BookingsBookingUidAttendees.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BookingsBookingUidAttendeesAttendeeId =
  os.getV2BookingsBookingUidAttendeesAttendeeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2BookingsBookingUidAttendeesAttendeeId =
  os.deleteV2BookingsBookingUidAttendeesAttendeeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2BookingsBookingUidGuests = os.postV2BookingsBookingUidGuests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CalendarsConnections = os.getV2CalendarsConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CalendarsConnectionsConnectionIdEvents =
  os.getV2CalendarsConnectionsConnectionIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CalendarsConnectionsConnectionIdEvents =
  os.postV2CalendarsConnectionsConnectionIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CalendarsConnectionsConnectionIdEventsEventId =
  os.getV2CalendarsConnectionsConnectionIdEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2CalendarsConnectionsConnectionIdEventsEventId =
  os.deleteV2CalendarsConnectionsConnectionIdEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2CalendarsConnectionsConnectionIdEventsEventId =
  os.patchV2CalendarsConnectionsConnectionIdEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CalendarsConnectionsConnectionIdFreebusy =
  os.getV2CalendarsConnectionsConnectionIdFreebusy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CalendarsCalendarEventsEventUid = os.getV2CalendarsCalendarEventsEventUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2CalendarsCalendarEventsEventUid =
  os.deleteV2CalendarsCalendarEventsEventUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2CalendarsCalendarEventsEventUid =
  os.patchV2CalendarsCalendarEventsEventUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CalendarsCalendarEventEventUid = os.getV2CalendarsCalendarEventEventUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2CalendarsCalendarEventEventUid =
  os.patchV2CalendarsCalendarEventEventUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CalendarsCalendarEvents = os.getV2CalendarsCalendarEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CalendarsCalendarEvents = os.postV2CalendarsCalendarEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CalendarsCalendarFreebusy = os.getV2CalendarsCalendarFreebusy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CalendarsIcsFeedSave = os.postV2CalendarsIcsFeedSave.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CalendarsIcsFeedCheck = os.getV2CalendarsIcsFeedCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CalendarsBusyTimes = os.getV2CalendarsBusyTimes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Calendars = os.getV2Calendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CalendarsCalendarConnect = os.getV2CalendarsCalendarConnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CalendarsCalendarSave = os.getV2CalendarsCalendarSave.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CalendarsCalendarCredentials = os.postV2CalendarsCalendarCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CalendarsCalendarCheck = os.getV2CalendarsCalendarCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CalendarsCalendarDisconnect = os.postV2CalendarsCalendarDisconnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ConferencingAppConnect = os.postV2ConferencingAppConnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ConferencingAppOauthAuthUrl = os.getV2ConferencingAppOauthAuthUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ConferencingAppOauthCallback = os.getV2ConferencingAppOauthCallback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Conferencing = os.getV2Conferencing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ConferencingAppDefault = os.postV2ConferencingAppDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ConferencingDefault = os.getV2ConferencingDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2ConferencingAppDisconnect = os.deleteV2ConferencingAppDisconnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2OauthClientsClientIdUsers = os.getV2OauthClientsClientIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2OauthClientsClientIdUsers = os.postV2OauthClientsClientIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2OauthClientsClientIdUsersUserId = os.getV2OauthClientsClientIdUsersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2OauthClientsClientIdUsersUserId =
  os.deleteV2OauthClientsClientIdUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2OauthClientsClientIdUsersUserId =
  os.patchV2OauthClientsClientIdUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OauthClientsClientIdUsersUserIdForceRefresh =
  os.postV2OauthClientsClientIdUsersUserIdForceRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OauthClientIdRefresh = os.postV2OauthClientIdRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2OauthClientsClientIdWebhooks = os.getV2OauthClientsClientIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2OauthClientsClientIdWebhooks = os.postV2OauthClientsClientIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2OauthClientsClientIdWebhooks = os.deleteV2OauthClientsClientIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2OauthClientsClientIdWebhooksWebhookId =
  os.getV2OauthClientsClientIdWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2OauthClientsClientIdWebhooksWebhookId =
  os.deleteV2OauthClientsClientIdWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2OauthClientsClientIdWebhooksWebhookId =
  os.patchV2OauthClientsClientIdWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2OauthClients = os.getV2OauthClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OauthClients = os.postV2OauthClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2OauthClientsClientId = os.getV2OauthClientsClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2OauthClientsClientId = os.deleteV2OauthClientsClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2OauthClientsClientId = os.patchV2OauthClientsClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2DestinationCalendars = os.putV2DestinationCalendars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2EventTypes = os.getV2EventTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EventTypes = os.postV2EventTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EventTypesEventTypeId = os.getV2EventTypesEventTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2EventTypesEventTypeId = os.deleteV2EventTypesEventTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2EventTypesEventTypeId = os.patchV2EventTypesEventTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2EventTypesEventTypeIdWebhooks = os.getV2EventTypesEventTypeIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EventTypesEventTypeIdWebhooks = os.postV2EventTypesEventTypeIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2EventTypesEventTypeIdWebhooks =
  os.deleteV2EventTypesEventTypeIdWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EventTypesEventTypeIdWebhooksWebhookId =
  os.getV2EventTypesEventTypeIdWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2EventTypesEventTypeIdWebhooksWebhookId =
  os.deleteV2EventTypesEventTypeIdWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2EventTypesEventTypeIdWebhooksWebhookId =
  os.patchV2EventTypesEventTypeIdWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EventTypesEventTypeIdPrivateLinks =
  os.getV2EventTypesEventTypeIdPrivateLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EventTypesEventTypeIdPrivateLinks =
  os.postV2EventTypesEventTypeIdPrivateLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2EventTypesEventTypeIdPrivateLinksLinkId =
  os.deleteV2EventTypesEventTypeIdPrivateLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2EventTypesEventTypeIdPrivateLinksLinkId =
  os.patchV2EventTypesEventTypeIdPrivateLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Me = os.getV2Me.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Me = os.patchV2Me.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2AuthOauth2ClientsClientId = os.getV2AuthOauth2ClientsClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2AuthOauth2Token = os.postV2AuthOauth2Token.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Schedules = os.getV2Schedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Schedules = os.postV2Schedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SchedulesDefault = os.getV2SchedulesDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SchedulesScheduleId = os.getV2SchedulesScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2SchedulesScheduleId = os.deleteV2SchedulesScheduleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2SchedulesScheduleId = os.patchV2SchedulesScheduleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SelectedCalendars = os.postV2SelectedCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2SelectedCalendars = os.deleteV2SelectedCalendars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Slots = os.getV2Slots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SlotsReservations = os.postV2SlotsReservations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SlotsReservationsUid = os.getV2SlotsReservationsUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2SlotsReservationsUid = os.deleteV2SlotsReservationsUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2SlotsReservationsUid = os.patchV2SlotsReservationsUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2StripeConnect = os.getV2StripeConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StripeSave = os.getV2StripeSave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StripeCheck = os.getV2StripeCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VerifiedResourcesEmailsVerificationCodeRequest =
  os.postV2VerifiedResourcesEmailsVerificationCodeRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VerifiedResourcesPhonesVerificationCodeRequest =
  os.postV2VerifiedResourcesPhonesVerificationCodeRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VerifiedResourcesEmailsVerificationCodeVerify =
  os.postV2VerifiedResourcesEmailsVerificationCodeVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VerifiedResourcesPhonesVerificationCodeVerify =
  os.postV2VerifiedResourcesPhonesVerificationCodeVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2VerifiedResourcesEmails = os.getV2VerifiedResourcesEmails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2VerifiedResourcesPhones = os.getV2VerifiedResourcesPhones.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2VerifiedResourcesEmailsId = os.getV2VerifiedResourcesEmailsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2VerifiedResourcesPhonesId = os.getV2VerifiedResourcesPhonesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Webhooks = os.getV2Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Webhooks = os.postV2Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2WebhooksWebhookId = os.getV2WebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2WebhooksWebhookId = os.deleteV2WebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2WebhooksWebhookId = os.patchV2WebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
