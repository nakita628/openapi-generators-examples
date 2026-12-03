import { initTRPC } from '@trpc/server'
import { attributesRouter } from './attributes'
import { calendarsRouter } from './calendars'
import { commandsRouter } from './commands'
import { devicesRouter } from './devices'
import { driversRouter } from './drivers'
import { eventsRouter } from './events'
import { geofencesRouter } from './geofences'
import { groupsRouter } from './groups'
import { maintenanceRouter } from './maintenance'
import { notificationsRouter } from './notifications'
import { permissionsRouter } from './permissions'
import { positionsRouter } from './positions'
import { reportsRouter } from './reports'
import { serverRouter } from './server'
import { sessionRouter } from './session'
import { statisticsRouter } from './statistics'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  attributes: attributesRouter,
  calendars: calendarsRouter,
  commands: commandsRouter,
  devices: devicesRouter,
  drivers: driversRouter,
  events: eventsRouter,
  geofences: geofencesRouter,
  groups: groupsRouter,
  maintenance: maintenanceRouter,
  notifications: notificationsRouter,
  permissions: permissionsRouter,
  positions: positionsRouter,
  reports: reportsRouter,
  server: serverRouter,
  session: sessionRouter,
  statistics: statisticsRouter,
  users: usersRouter,
})
