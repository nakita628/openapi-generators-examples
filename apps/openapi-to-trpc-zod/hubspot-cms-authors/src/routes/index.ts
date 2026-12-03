import { initTRPC } from '@trpc/server'
import { cmsRouter } from './cms'

const t = initTRPC.create()

export const appRouter = t.router({ cms: cmsRouter })
