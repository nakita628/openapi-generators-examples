import { initTRPC } from '@trpc/server'
import { arrRouter } from './arr'
import { databasesRouter } from './databases'
import { healthRouter } from './health'
import { statusRouter } from './status'
import { openapiJsonRouter } from './openapi-json'
import { jobsRouter } from './jobs'
import { backupsRouter } from './backups'
import { announcementsRouter } from './announcements'

const t = initTRPC.create()

export const appRouter = t.router({
  arr: arrRouter,
  databases: databasesRouter,
  health: healthRouter,
  status: statusRouter,
  openapiJson: openapiJsonRouter,
  jobs: jobsRouter,
  backups: backupsRouter,
  announcements: announcementsRouter,
})
