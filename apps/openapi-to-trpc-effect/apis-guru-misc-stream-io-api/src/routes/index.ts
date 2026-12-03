import { initTRPC } from '@trpc/server'
import { appRouter } from './app'
import { blocklistsRouter } from './blocklists'
import { callsRouter } from './calls'
import { campaignsRouter } from './campaigns'
import { channelsRouter } from './channels'
import { channeltypesRouter } from './channeltypes'
import { checkPushRouter } from './check-push'
import { checkSqsRouter } from './check-sqs'
import { commandsRouter } from './commands'
import { connectRouter } from './connect'
import { devicesRouter } from './devices'
import { exportRouter } from './export'
import { exportChannelsRouter } from './export-channels'
import { guestRouter } from './guest'
import { importUrlsRouter } from './import-urls'
import { importsRouter } from './imports'
import { longpollRouter } from './longpoll'
import { membersRouter } from './members'
import { messagesRouter } from './messages'
import { moderationRouter } from './moderation'
import { ogRouter } from './og'
import { permissionsRouter } from './permissions'
import { pushProvidersRouter } from './push-providers'
import { queryBannedUsersRouter } from './query-banned-users'
import { rateLimitsRouter } from './rate-limits'
import { recipientsRouter } from './recipients'
import { rolesRouter } from './roles'
import { searchRouter } from './search'
import { segmentsRouter } from './segments'
import { syncRouter } from './sync'
import { tasksRouter } from './tasks'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  app: appRouter,
  blocklists: blocklistsRouter,
  calls: callsRouter,
  campaigns: campaignsRouter,
  channels: channelsRouter,
  channeltypes: channeltypesRouter,
  checkPush: checkPushRouter,
  checkSqs: checkSqsRouter,
  commands: commandsRouter,
  connect: connectRouter,
  devices: devicesRouter,
  export: exportRouter,
  exportChannels: exportChannelsRouter,
  guest: guestRouter,
  importUrls: importUrlsRouter,
  imports: importsRouter,
  longpoll: longpollRouter,
  members: membersRouter,
  messages: messagesRouter,
  moderation: moderationRouter,
  og: ogRouter,
  permissions: permissionsRouter,
  pushProviders: pushProvidersRouter,
  queryBannedUsers: queryBannedUsersRouter,
  rateLimits: rateLimitsRouter,
  recipients: recipientsRouter,
  roles: rolesRouter,
  search: searchRouter,
  segments: segmentsRouter,
  sync: syncRouter,
  tasks: tasksRouter,
  users: usersRouter,
})
