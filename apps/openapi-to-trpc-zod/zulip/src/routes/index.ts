import { initTRPC } from '@trpc/server'
import { fetchApiKeyRouter } from './fetch-api-key'
import { jwtRouter } from './jwt'
import { devFetchApiKeyRouter } from './dev-fetch-api-key'
import { devListUsersRouter } from './dev-list-users'
import { eventsRouter } from './events'
import { getStreamIdRouter } from './get-stream-id'
import { markAllAsReadRouter } from './mark-all-as-read'
import { markStreamAsReadRouter } from './mark-stream-as-read'
import { markTopicAsReadRouter } from './mark-topic-as-read'
import { attachmentsRouter } from './attachments'
import { botStorageRouter } from './bot-storage'
import { draftsRouter } from './drafts'
import { navigationViewsRouter } from './navigation-views'
import { savedSnippetsRouter } from './saved-snippets'
import { remindersRouter } from './reminders'
import { scheduledMessagesRouter } from './scheduled-messages'
import { defaultStreamsRouter } from './default-streams'
import { messagesRouter } from './messages'
import { userUploadsRouter } from './user-uploads'
import { thumbnailRouter } from './thumbnail'
import { usersRouter } from './users'
import { mobilePushRouter } from './mobile-push'
import { remotesRouter } from './remotes'
import { registerClientDeviceRouter } from './register-client-device'
import { removeClientDeviceRouter } from './remove-client-device'
import { userTopicsRouter } from './user-topics'
import { realmRouter } from './realm'
import { exportRouter } from './export'
import { invitesRouter } from './invites'
import { registerRouter } from './register'
import { serverSettingsRouter } from './server-settings'
import { settingsRouter } from './settings'
import { streamsRouter } from './streams'
import { typingRouter } from './typing'
import { channelsRouter } from './channels'
import { userGroupsRouter } from './user-groups'
import { channelFoldersRouter } from './channel-folders'
import { botsRouter } from './bots'
import { realTimeRouter } from './real-time'
import { restErrorHandlingRouter } from './rest-error-handling'
import { zulipOutgoingWebhookRouter } from './zulip-outgoing-webhook'
import { callsRouter } from './calls'

const t = initTRPC.create()

export const appRouter = t.router({
  fetchApiKey: fetchApiKeyRouter,
  jwt: jwtRouter,
  devFetchApiKey: devFetchApiKeyRouter,
  devListUsers: devListUsersRouter,
  events: eventsRouter,
  getStreamId: getStreamIdRouter,
  markAllAsRead: markAllAsReadRouter,
  markStreamAsRead: markStreamAsReadRouter,
  markTopicAsRead: markTopicAsReadRouter,
  attachments: attachmentsRouter,
  botStorage: botStorageRouter,
  drafts: draftsRouter,
  navigationViews: navigationViewsRouter,
  savedSnippets: savedSnippetsRouter,
  reminders: remindersRouter,
  scheduledMessages: scheduledMessagesRouter,
  defaultStreams: defaultStreamsRouter,
  messages: messagesRouter,
  userUploads: userUploadsRouter,
  thumbnail: thumbnailRouter,
  users: usersRouter,
  mobilePush: mobilePushRouter,
  remotes: remotesRouter,
  registerClientDevice: registerClientDeviceRouter,
  removeClientDevice: removeClientDeviceRouter,
  userTopics: userTopicsRouter,
  realm: realmRouter,
  export: exportRouter,
  invites: invitesRouter,
  register: registerRouter,
  serverSettings: serverSettingsRouter,
  settings: settingsRouter,
  streams: streamsRouter,
  typing: typingRouter,
  channels: channelsRouter,
  userGroups: userGroupsRouter,
  channelFolders: channelFoldersRouter,
  bots: botsRouter,
  realTime: realTimeRouter,
  restErrorHandling: restErrorHandlingRouter,
  zulipOutgoingWebhook: zulipOutgoingWebhookRouter,
  calls: callsRouter,
})
