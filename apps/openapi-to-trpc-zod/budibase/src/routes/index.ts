import { initTRPC } from '@trpc/server'
import { applicationsRouter } from './applications'
import { metricsRouter } from './metrics'
import { queriesRouter } from './queries'
import { rolesRouter } from './roles'
import { tablesRouter } from './tables'
import { usersRouter } from './users'
import { viewsRouter } from './views'
import { workspacesRouter } from './workspaces'

const t = initTRPC.create()

export const appRouter = t.router({
  applications: applicationsRouter,
  metrics: metricsRouter,
  queries: queriesRouter,
  roles: rolesRouter,
  tables: tablesRouter,
  users: usersRouter,
  views: viewsRouter,
  workspaces: workspacesRouter,
})
