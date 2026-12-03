import { initTRPC } from '@trpc/server'
import { reportsRouter } from './reports'
import { settingsRouter } from './settings'

const t = initTRPC.create()

export const appRouter = t.router({ reports: reportsRouter, settings: settingsRouter })
