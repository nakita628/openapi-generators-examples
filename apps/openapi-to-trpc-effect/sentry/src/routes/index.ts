import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { organizationsRouter } from './organizations'
import { projectsRouter } from './projects'
import { seerRouter } from './seer'
import { sentryAppInstallationsRouter } from './sentry-app-installations'
import { sentryAppsRouter } from './sentry-apps'
import { teamsRouter } from './teams'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  organizations: organizationsRouter,
  projects: projectsRouter,
  seer: seerRouter,
  sentryAppInstallations: sentryAppInstallationsRouter,
  sentryApps: sentryAppsRouter,
  teams: teamsRouter,
  users: usersRouter,
})
