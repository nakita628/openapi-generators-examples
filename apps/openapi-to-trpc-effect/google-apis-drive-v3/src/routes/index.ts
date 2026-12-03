import { initTRPC } from '@trpc/server'
import { aboutRouter } from './about'
import { appsRouter } from './apps'
import { changesRouter } from './changes'
import { channelsRouter } from './channels'
import { drivesRouter } from './drives'
import { filesRouter } from './files'
import { teamdrivesRouter } from './teamdrives'

const t = initTRPC.create()

export const appRouter = t.router({
  about: aboutRouter,
  apps: appsRouter,
  changes: changesRouter,
  channels: channelsRouter,
  drives: drivesRouter,
  files: filesRouter,
  teamdrives: teamdrivesRouter,
})
