import { initTRPC } from '@trpc/server'
import { forecastSubmissionsRouter } from './forecast-submissions'

const t = initTRPC.create()

export const appRouter = t.router({ forecastSubmissions: forecastSubmissionsRouter })
