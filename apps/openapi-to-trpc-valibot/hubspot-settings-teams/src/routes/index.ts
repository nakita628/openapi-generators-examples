import { initTRPC } from '@trpc/server'
import { settingsRouter } from './settings'

const t = initTRPC.create()

export const appRouter = t.router({ settings: settingsRouter })
