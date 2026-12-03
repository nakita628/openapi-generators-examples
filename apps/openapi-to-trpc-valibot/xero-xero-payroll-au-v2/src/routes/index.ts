import { initTRPC } from '@trpc/server'
import { TimesheetsRouter } from './timesheets'

const t = initTRPC.create()

export const appRouter = t.router({ Timesheets: TimesheetsRouter })
