import { initTRPC } from '@trpc/server'
import { actionNotificationExportResultsRouter } from './action-notification-export-results'
import { actionNotificationExportsRouter } from './action-notification-exports'
import { actionWebhookFailuresRouter } from './action-webhook-failures'
import { apiKeyRouter } from './api-key'
import { apiKeysRouter } from './api-keys'
import { appsRouter } from './apps'
import { as2IncomingMessagesRouter } from './as2-incoming-messages'
import { as2OutgoingMessagesRouter } from './as2-outgoing-messages'
import { as2PartnersRouter } from './as2-partners'
import { as2StationsRouter } from './as2-stations'
import { automationRunsRouter } from './automation-runs'
import { automationsRouter } from './automations'
import { bandwidthSnapshotsRouter } from './bandwidth-snapshots'
import { behaviorsRouter } from './behaviors'
import { bundleDownloadsRouter } from './bundle-downloads'
import { bundleNotificationsRouter } from './bundle-notifications'
import { bundleRecipientsRouter } from './bundle-recipients'
import { bundleRegistrationsRouter } from './bundle-registrations'
import { bundlesRouter } from './bundles'
import { clickwrapsRouter } from './clickwraps'
import { dnsRecordsRouter } from './dns-records'
import { externalEventsRouter } from './external-events'
import { fileActionsRouter } from './file-actions'
import { fileCommentReactionsRouter } from './file-comment-reactions'
import { fileCommentsRouter } from './file-comments'
import { fileMigrationsRouter } from './file-migrations'
import { filesRouter } from './files'
import { foldersRouter } from './folders'
import { formFieldSetsRouter } from './form-field-sets'
import { groupUsersRouter } from './group-users'
import { groupsRouter } from './groups'
import { historyRouter } from './history'
import { historyExportResultsRouter } from './history-export-results'
import { historyExportsRouter } from './history-exports'
import { inboxRecipientsRouter } from './inbox-recipients'
import { inboxRegistrationsRouter } from './inbox-registrations'
import { inboxUploadsRouter } from './inbox-uploads'
import { invoicesRouter } from './invoices'
import { ipAddressesRouter } from './ip-addresses'
import { locksRouter } from './locks'
import { messageCommentReactionsRouter } from './message-comment-reactions'
import { messageCommentsRouter } from './message-comments'
import { messageReactionsRouter } from './message-reactions'
import { messagesRouter } from './messages'
import { notificationsRouter } from './notifications'
import { paymentsRouter } from './payments'
import { permissionsRouter } from './permissions'
import { prioritiesRouter } from './priorities'
import { projectsRouter } from './projects'
import { publicKeysRouter } from './public-keys'
import { remoteBandwidthSnapshotsRouter } from './remote-bandwidth-snapshots'
import { remoteServersRouter } from './remote-servers'
import { requestsRouter } from './requests'
import { sessionsRouter } from './sessions'
import { settingsChangesRouter } from './settings-changes'
import { sftpHostKeysRouter } from './sftp-host-keys'
import { siteRouter } from './site'
import { ssoStrategiesRouter } from './sso-strategies'
import { stylesRouter } from './styles'
import { usageDailySnapshotsRouter } from './usage-daily-snapshots'
import { usageSnapshotsRouter } from './usage-snapshots'
import { userRouter } from './user'
import { userCipherUsesRouter } from './user-cipher-uses'
import { userRequestsRouter } from './user-requests'
import { usersRouter } from './users'
import { webhookTestsRouter } from './webhook-tests'

const t = initTRPC.create()

export const appRouter = t.router({
  actionNotificationExportResults: actionNotificationExportResultsRouter,
  actionNotificationExports: actionNotificationExportsRouter,
  actionWebhookFailures: actionWebhookFailuresRouter,
  apiKey: apiKeyRouter,
  apiKeys: apiKeysRouter,
  apps: appsRouter,
  as2IncomingMessages: as2IncomingMessagesRouter,
  as2OutgoingMessages: as2OutgoingMessagesRouter,
  as2Partners: as2PartnersRouter,
  as2Stations: as2StationsRouter,
  automationRuns: automationRunsRouter,
  automations: automationsRouter,
  bandwidthSnapshots: bandwidthSnapshotsRouter,
  behaviors: behaviorsRouter,
  bundleDownloads: bundleDownloadsRouter,
  bundleNotifications: bundleNotificationsRouter,
  bundleRecipients: bundleRecipientsRouter,
  bundleRegistrations: bundleRegistrationsRouter,
  bundles: bundlesRouter,
  clickwraps: clickwrapsRouter,
  dnsRecords: dnsRecordsRouter,
  externalEvents: externalEventsRouter,
  fileActions: fileActionsRouter,
  fileCommentReactions: fileCommentReactionsRouter,
  fileComments: fileCommentsRouter,
  fileMigrations: fileMigrationsRouter,
  files: filesRouter,
  folders: foldersRouter,
  formFieldSets: formFieldSetsRouter,
  groupUsers: groupUsersRouter,
  groups: groupsRouter,
  history: historyRouter,
  historyExportResults: historyExportResultsRouter,
  historyExports: historyExportsRouter,
  inboxRecipients: inboxRecipientsRouter,
  inboxRegistrations: inboxRegistrationsRouter,
  inboxUploads: inboxUploadsRouter,
  invoices: invoicesRouter,
  ipAddresses: ipAddressesRouter,
  locks: locksRouter,
  messageCommentReactions: messageCommentReactionsRouter,
  messageComments: messageCommentsRouter,
  messageReactions: messageReactionsRouter,
  messages: messagesRouter,
  notifications: notificationsRouter,
  payments: paymentsRouter,
  permissions: permissionsRouter,
  priorities: prioritiesRouter,
  projects: projectsRouter,
  publicKeys: publicKeysRouter,
  remoteBandwidthSnapshots: remoteBandwidthSnapshotsRouter,
  remoteServers: remoteServersRouter,
  requests: requestsRouter,
  sessions: sessionsRouter,
  settingsChanges: settingsChangesRouter,
  sftpHostKeys: sftpHostKeysRouter,
  site: siteRouter,
  ssoStrategies: ssoStrategiesRouter,
  styles: stylesRouter,
  usageDailySnapshots: usageDailySnapshotsRouter,
  usageSnapshots: usageSnapshotsRouter,
  user: userRouter,
  userCipherUses: userCipherUsesRouter,
  userRequests: userRequestsRouter,
  users: usersRouter,
  webhookTests: webhookTestsRouter,
})
