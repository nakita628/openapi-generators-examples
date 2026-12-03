import { initTRPC } from '@trpc/server'
import { forecastSettingsRouter } from './forecast-settings'

const t = initTRPC.create()

export const appRouter = t.router({ forecastSettings: forecastSettingsRouter })
