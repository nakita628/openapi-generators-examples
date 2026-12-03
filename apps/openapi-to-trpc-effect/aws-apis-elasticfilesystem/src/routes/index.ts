import { initTRPC } from '@trpc/server'
import { _20150201Router } from './20150201'

const t = initTRPC.create()

export const appRouter = t.router({ _20150201: _20150201Router })
