import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { apiRouter } from './api'
import { archiveFilesRouter } from './archive-files'
import { chatRouter } from './chat'
import { contactsRouter } from './contacts'
import { groupsRouter } from './groups'
import { h323Router } from './h323'
import { imRouter } from './im'
import { liveMeetingsRouter } from './live-meetings'
import { meetingsRouter } from './meetings'
import { metricsRouter } from './metrics'
import { pastMeetingsRouter } from './past-meetings'
import { pastWebinarsRouter } from './past-webinars'
import { phoneRouter } from './phone'
import { reportRouter } from './report'
import { rolesRouter } from './roles'
import { roomsRouter } from './rooms'
import { sipPhonesRouter } from './sip-phones'
import { sipTrunkRouter } from './sip-trunk'
import { trackingFieldsRouter } from './tracking-fields'
import { tspRouter } from './tsp'
import { usersRouter } from './users'
import { webinarsRouter } from './webinars'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  api: apiRouter,
  archiveFiles: archiveFilesRouter,
  chat: chatRouter,
  contacts: contactsRouter,
  groups: groupsRouter,
  h323: h323Router,
  im: imRouter,
  liveMeetings: liveMeetingsRouter,
  meetings: meetingsRouter,
  metrics: metricsRouter,
  pastMeetings: pastMeetingsRouter,
  pastWebinars: pastWebinarsRouter,
  phone: phoneRouter,
  report: reportRouter,
  roles: rolesRouter,
  rooms: roomsRouter,
  sipPhones: sipPhonesRouter,
  sipTrunk: sipTrunkRouter,
  trackingFields: trackingFieldsRouter,
  tsp: tspRouter,
  users: usersRouter,
  webinars: webinarsRouter,
})
