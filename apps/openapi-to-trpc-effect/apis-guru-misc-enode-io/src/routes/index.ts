import { initTRPC } from '@trpc/server'
import { chargersRouter } from './chargers'
import { chargingLocationsRouter } from './charging-locations'
import { healthRouter } from './health'
import { meRouter } from './me'
import { statisticsRouter } from './statistics'
import { usersRouter } from './users'
import { vehiclesRouter } from './vehicles'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  chargers: chargersRouter,
  chargingLocations: chargingLocationsRouter,
  health: healthRouter,
  me: meRouter,
  statistics: statisticsRouter,
  users: usersRouter,
  vehicles: vehiclesRouter,
  webhooks: webhooksRouter,
})
