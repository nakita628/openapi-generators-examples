import { initTRPC } from '@trpc/server'
import { ipRouter } from './ip'
import { ipTxtRouter } from './ip-txt'
import { timezoneRouter } from './timezone'
import { timezoneTxtRouter } from './timezone-txt'

const t = initTRPC.create()

export const appRouter = t.router({
  ip: ipRouter,
  ipTxt: ipTxtRouter,
  timezone: timezoneRouter,
  timezoneTxt: timezoneTxtRouter,
})
