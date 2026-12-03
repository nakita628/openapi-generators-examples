import { initTRPC } from '@trpc/server'
import { apiKeysRouter } from './api-keys'
import { projectsRouter } from './projects'
import { consumptionHistoryRouter } from './consumption-history'
import { organizationsRouter } from './organizations'
import { regionsRouter } from './regions'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  apiKeys: apiKeysRouter,
  projects: projectsRouter,
  consumptionHistory: consumptionHistoryRouter,
  organizations: organizationsRouter,
  regions: regionsRouter,
  users: usersRouter,
})
