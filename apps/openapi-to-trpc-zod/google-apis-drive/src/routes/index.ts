import { initTRPC } from '@trpc/server'
import { aboutRouter } from './about'
import { changesRouter } from './changes'
import { channelsRouter } from './channels'
import { drivesRouter } from './drives'
import { filesRouter } from './files'
import { teamdrivesRouter } from './teamdrives'

const t = initTRPC.create()

export const appRouter = t.router({
  about: aboutRouter,
  changes: changesRouter,
  channels: channelsRouter,
  drives: drivesRouter,
  files: filesRouter,
  teamdrives: teamdrivesRouter,
})
