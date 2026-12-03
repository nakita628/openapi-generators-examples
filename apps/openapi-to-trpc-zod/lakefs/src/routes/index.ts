import { initTRPC } from '@trpc/server'
import { setupCommPrefsRouter } from './setup-comm-prefs'
import { setupLakefsRouter } from './setup-lakefs'
import { userRouter } from './user'
import { authRouter } from './auth'
import { stsRouter } from './sts'
import { repositoriesRouter } from './repositories'
import { healthcheckRouter } from './healthcheck'
import { configRouter } from './config'
import { statisticsRouter } from './statistics'
import { usageReportRouter } from './usage-report'

const t = initTRPC.create()

export const appRouter = t.router({
  setupCommPrefs: setupCommPrefsRouter,
  setupLakefs: setupLakefsRouter,
  user: userRouter,
  auth: authRouter,
  sts: stsRouter,
  repositories: repositoriesRouter,
  healthcheck: healthcheckRouter,
  config: configRouter,
  statistics: statisticsRouter,
  usageReport: usageReportRouter,
})
