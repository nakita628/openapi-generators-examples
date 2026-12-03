import { initTRPC } from '@trpc/server'
import { healthRouter } from './health'
import { configRouter } from './config'
import { langRouter } from './lang'
import { dashboardRouter } from './dashboard'
import { settingsRouter } from './settings'
import { adminRouter } from './admin'
import { logsRouter } from './logs'
import { subscribersRouter } from './subscribers'
import { bouncesRouter } from './bounces'
import { listsRouter } from './lists'
import { importRouter } from './import'
import { campaignsRouter } from './campaigns'
import { mediaRouter } from './media'
import { templatesRouter } from './templates'
import { txRouter } from './tx'
import { maintenanceRouter } from './maintenance'
import { publicRouter } from './public'

const t = initTRPC.create()

export const appRouter = t.router({
  health: healthRouter,
  config: configRouter,
  lang: langRouter,
  dashboard: dashboardRouter,
  settings: settingsRouter,
  admin: adminRouter,
  logs: logsRouter,
  subscribers: subscribersRouter,
  bounces: bouncesRouter,
  lists: listsRouter,
  import: importRouter,
  campaigns: campaignsRouter,
  media: mediaRouter,
  templates: templatesRouter,
  tx: txRouter,
  maintenance: maintenanceRouter,
  public: publicRouter,
})
