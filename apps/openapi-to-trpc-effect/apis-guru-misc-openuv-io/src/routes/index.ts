import { initTRPC } from '@trpc/server'
import { forecastRouter } from './forecast'
import { protectionRouter } from './protection'
import { uvRouter } from './uv'

const t = initTRPC.create()

export const appRouter = t.router({
  forecast: forecastRouter,
  protection: protectionRouter,
  uv: uvRouter,
})
