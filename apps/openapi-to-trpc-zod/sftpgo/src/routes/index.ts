import { initTRPC } from '@trpc/server'
import { healthzRouter } from './healthz'
import { sharesRouter } from './shares'
import { tokenRouter } from './token'
import { logoutRouter } from './logout'
import { userRouter } from './user'
import { versionRouter } from './version'
import { adminRouter } from './admin'
import { connectionsRouter } from './connections'
import { iplistsRouter } from './iplists'
import { defenderRouter } from './defender'
import { retentionRouter } from './retention'
import { quotasRouter } from './quotas'
import { foldersRouter } from './folders'
import { groupsRouter } from './groups'
import { rolesRouter } from './roles'
import { eventactionsRouter } from './eventactions'
import { eventrulesRouter } from './eventrules'
import { eventsRouter } from './events'
import { apikeysRouter } from './apikeys'
import { adminsRouter } from './admins'
import { usersRouter } from './users'
import { statusRouter } from './status'
import { dumpdataRouter } from './dumpdata'
import { loaddataRouter } from './loaddata'

const t = initTRPC.create()

export const appRouter = t.router({
  healthz: healthzRouter,
  shares: sharesRouter,
  token: tokenRouter,
  logout: logoutRouter,
  user: userRouter,
  version: versionRouter,
  admin: adminRouter,
  connections: connectionsRouter,
  iplists: iplistsRouter,
  defender: defenderRouter,
  retention: retentionRouter,
  quotas: quotasRouter,
  folders: foldersRouter,
  groups: groupsRouter,
  roles: rolesRouter,
  eventactions: eventactionsRouter,
  eventrules: eventrulesRouter,
  events: eventsRouter,
  apikeys: apikeysRouter,
  admins: adminsRouter,
  users: usersRouter,
  status: statusRouter,
  dumpdata: dumpdataRouter,
  loaddata: loaddataRouter,
})
