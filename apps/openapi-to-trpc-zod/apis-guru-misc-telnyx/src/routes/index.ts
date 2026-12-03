import { initTRPC } from '@trpc/server'
import { actionsRouter } from './actions'
import { addressesRouter } from './addresses'
import { authenticationProvidersRouter } from './authentication-providers'
import { availablePhoneNumberBlocksRouter } from './available-phone-number-blocks'
import { availablePhoneNumbersRouter } from './available-phone-numbers'
import { balanceRouter } from './balance'
import { billingGroupsRouter } from './billing-groups'
import { callControlApplicationsRouter } from './call-control-applications'
import { callEventsRouter } from './call-events'
import { callsRouter } from './calls'
import { commentsRouter } from './comments'
import { conferencesRouter } from './conferences'
import { connectionsRouter } from './connections'
import { credentialConnectionsRouter } from './credential-connections'
import { detailRecordsRouter } from './detail-records'
import { documentLinksRouter } from './document-links'
import { documentsRouter } from './documents'
import { faxApplicationsRouter } from './fax-applications'
import { faxesRouter } from './faxes'
import { fqdnConnectionsRouter } from './fqdn-connections'
import { fqdnsRouter } from './fqdns'
import { inventoryCoverageRouter } from './inventory-coverage'
import { ipConnectionsRouter } from './ip-connections'
import { ipsRouter } from './ips'
import { ledgerBillingGroupReportsRouter } from './ledger-billing-group-reports'
import { managedAccountsRouter } from './managed-accounts'
import { mediaRouter } from './media'
import { messageDetailRecordsRouter } from './message-detail-records'
import { messagesRouter } from './messages'
import { messagingHostedNumberOrdersRouter } from './messaging-hosted-number-orders'
import { messagingHostedNumbersRouter } from './messaging-hosted-numbers'
import { messagingProfileMetricsRouter } from './messaging-profile-metrics'
import { messagingProfilesRouter } from './messaging-profiles'
import { messagingUrlDomainsRouter } from './messaging-url-domains'
import { mobileOperatorNetworksRouter } from './mobile-operator-networks'
import { notificationChannelsRouter } from './notification-channels'
import { notificationEventConditionsRouter } from './notification-event-conditions'
import { notificationEventsRouter } from './notification-events'
import { notificationProfilesRouter } from './notification-profiles'
import { notificationSettingsRouter } from './notification-settings'
import { numberBlockOrdersRouter } from './number-block-orders'
import { numberLookupRouter } from './number-lookup'
import { numberOrderDocumentsRouter } from './number-order-documents'
import { numberOrderPhoneNumbersRouter } from './number-order-phone-numbers'
import { numberOrdersRouter } from './number-orders'
import { numberReservationsRouter } from './number-reservations'
import { otaUpdatesRouter } from './ota-updates'
import { outboundVoiceProfilesRouter } from './outbound-voice-profiles'
import { phoneNumberBlocksRouter } from './phone-number-blocks'
import { phoneNumbersRouter } from './phone-numbers'
import { portabilityChecksRouter } from './portability-checks'
import { portingOrdersRouter } from './porting-orders'
import { portingPhoneNumbersRouter } from './porting-phone-numbers'
import { portoutsRouter } from './portouts'
import { privateWirelessGatewaysRouter } from './private-wireless-gateways'
import { queuesRouter } from './queues'
import { recordingsRouter } from './recordings'
import { reportsRouter } from './reports'
import { requirementTypesRouter } from './requirement-types'
import { requirementsRouter } from './requirements'
import { roomParticipantsRouter } from './room-participants'
import { roomSessionsRouter } from './room-sessions'
import { roomsRouter } from './rooms'
import { shortCodesRouter } from './short-codes'
import { simCardGroupActionsRouter } from './sim-card-group-actions'
import { simCardGroupsRouter } from './sim-card-groups'
import { simCardOrderPreviewRouter } from './sim-card-order-preview'
import { simCardOrdersRouter } from './sim-card-orders'
import { simCardsRouter } from './sim-cards'
import { subNumberOrdersRouter } from './sub-number-orders'
import { telephonyCredentialsRouter } from './telephony-credentials'
import { texmlApplicationsRouter } from './texml-applications'
import { verificationsRouter } from './verifications'
import { verifyProfilesRouter } from './verify-profiles'
import { webhookDeliveriesRouter } from './webhook-deliveries'
import { whatsappContactsRouter } from './whatsapp-contacts'
import { whatsappDetailRecordReportsRouter } from './whatsapp-detail-record-reports'
import { whatsappMediaRouter } from './whatsapp-media'
import { whatsappMessagesRouter } from './whatsapp-messages'
import { whatsappUsageAggregationsRouter } from './whatsapp-usage-aggregations'
import { whatsappUsersRouter } from './whatsapp-users'
import { wirelessRouter } from './wireless'

const t = initTRPC.create()

export const appRouter = t.router({
  actions: actionsRouter,
  addresses: addressesRouter,
  authenticationProviders: authenticationProvidersRouter,
  availablePhoneNumberBlocks: availablePhoneNumberBlocksRouter,
  availablePhoneNumbers: availablePhoneNumbersRouter,
  balance: balanceRouter,
  billingGroups: billingGroupsRouter,
  callControlApplications: callControlApplicationsRouter,
  callEvents: callEventsRouter,
  calls: callsRouter,
  comments: commentsRouter,
  conferences: conferencesRouter,
  connections: connectionsRouter,
  credentialConnections: credentialConnectionsRouter,
  detailRecords: detailRecordsRouter,
  documentLinks: documentLinksRouter,
  documents: documentsRouter,
  faxApplications: faxApplicationsRouter,
  faxes: faxesRouter,
  fqdnConnections: fqdnConnectionsRouter,
  fqdns: fqdnsRouter,
  inventoryCoverage: inventoryCoverageRouter,
  ipConnections: ipConnectionsRouter,
  ips: ipsRouter,
  ledgerBillingGroupReports: ledgerBillingGroupReportsRouter,
  managedAccounts: managedAccountsRouter,
  media: mediaRouter,
  messageDetailRecords: messageDetailRecordsRouter,
  messages: messagesRouter,
  messagingHostedNumberOrders: messagingHostedNumberOrdersRouter,
  messagingHostedNumbers: messagingHostedNumbersRouter,
  messagingProfileMetrics: messagingProfileMetricsRouter,
  messagingProfiles: messagingProfilesRouter,
  messagingUrlDomains: messagingUrlDomainsRouter,
  mobileOperatorNetworks: mobileOperatorNetworksRouter,
  notificationChannels: notificationChannelsRouter,
  notificationEventConditions: notificationEventConditionsRouter,
  notificationEvents: notificationEventsRouter,
  notificationProfiles: notificationProfilesRouter,
  notificationSettings: notificationSettingsRouter,
  numberBlockOrders: numberBlockOrdersRouter,
  numberLookup: numberLookupRouter,
  numberOrderDocuments: numberOrderDocumentsRouter,
  numberOrderPhoneNumbers: numberOrderPhoneNumbersRouter,
  numberOrders: numberOrdersRouter,
  numberReservations: numberReservationsRouter,
  otaUpdates: otaUpdatesRouter,
  outboundVoiceProfiles: outboundVoiceProfilesRouter,
  phoneNumberBlocks: phoneNumberBlocksRouter,
  phoneNumbers: phoneNumbersRouter,
  portabilityChecks: portabilityChecksRouter,
  portingOrders: portingOrdersRouter,
  portingPhoneNumbers: portingPhoneNumbersRouter,
  portouts: portoutsRouter,
  privateWirelessGateways: privateWirelessGatewaysRouter,
  queues: queuesRouter,
  recordings: recordingsRouter,
  reports: reportsRouter,
  requirementTypes: requirementTypesRouter,
  requirements: requirementsRouter,
  roomParticipants: roomParticipantsRouter,
  roomSessions: roomSessionsRouter,
  rooms: roomsRouter,
  shortCodes: shortCodesRouter,
  simCardGroupActions: simCardGroupActionsRouter,
  simCardGroups: simCardGroupsRouter,
  simCardOrderPreview: simCardOrderPreviewRouter,
  simCardOrders: simCardOrdersRouter,
  simCards: simCardsRouter,
  subNumberOrders: subNumberOrdersRouter,
  telephonyCredentials: telephonyCredentialsRouter,
  texmlApplications: texmlApplicationsRouter,
  verifications: verificationsRouter,
  verifyProfiles: verifyProfilesRouter,
  webhookDeliveries: webhookDeliveriesRouter,
  whatsappContacts: whatsappContactsRouter,
  whatsappDetailRecordReports: whatsappDetailRecordReportsRouter,
  whatsappMedia: whatsappMediaRouter,
  whatsappMessages: whatsappMessagesRouter,
  whatsappUsageAggregations: whatsappUsageAggregationsRouter,
  whatsappUsers: whatsappUsersRouter,
  wireless: wirelessRouter,
})
