import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { exportRouter } from './export'
import { orgRouter } from './org'
import { releasesRouter } from './releases'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  export: exportRouter,
  org: orgRouter,
  releases: releasesRouter,
})
