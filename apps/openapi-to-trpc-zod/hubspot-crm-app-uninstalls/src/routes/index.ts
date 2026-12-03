import { initTRPC } from '@trpc/server'
import { appinstallsRouter } from './appinstalls'

const t = initTRPC.create()

export const appRouter = t.router({ appinstalls: appinstallsRouter })
